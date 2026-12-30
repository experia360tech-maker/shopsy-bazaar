import { ArrowLeft, Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { customerApi, getActivePanel, getToken, type ApiRecord } from "@/lib/api";
import { formatINR, MAX_QTY_PER_LINE } from "@/lib/shop";
import { useShop } from "@/hooks/use-shop";

type Step = "cart" | "address" | "review" | "success";
const EMPTY_ADDRESS = {
  label: "Home",
  full_name: "",
  phone: "",
  address_line1: "",
  address_line2: "",
  city: "",
  state: "",
  postal_code: "",
  country: "India",
};

function responseRows(response: ApiRecord): ApiRecord[] {
  const data = response?.data?.data ?? response?.data ?? response;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function responseData(response: ApiRecord): ApiRecord {
  return response?.data?.data ?? response?.data ?? response;
}

function amountFrom(data: ApiRecord, keys: string[]): number | undefined {
  const sources = [data?.totals, data?.summary, data];
  for (const source of sources) {
    for (const key of keys) {
      const value = source?.[key];
      if (value == null || value === "") continue;
      const amount = Number(value);
      if (Number.isFinite(amount)) return amount;
    }
  }
  return undefined;
}

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    lines,
    totals,
    setQty,
    removeLine,
    reloadCart,
    cartOpen,
    setCartOpen,
    checkoutOnOpen,
    setCheckoutOnOpen,
  } = useShop();
  const [step, setStep] = useState<Step>("cart");
  const [addresses, setAddresses] = useState<ApiRecord[]>([]);
  const [addressId, setAddressId] = useState<number | null>(null);
  const [addressForm, setAddressForm] = useState(EMPTY_ADDRESS);
  const [addingAddress, setAddingAddress] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [quote, setQuote] = useState<ApiRecord | null>(null);
  const [order, setOrder] = useState<ApiRecord | null>(null);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);
  const beginBusy = useCallback(() => {
    if (busyRef.current) return false;
    busyRef.current = true;
    setBusy(true);
    return true;
  }, []);
  const endBusy = useCallback(() => {
    busyRef.current = false;
    setBusy(false);
  }, []);

  const openAddresses = useCallback(async () => {
    if (!getToken() || getActivePanel() !== "website") {
      await navigate({ to: "/login" });
      return;
    }
    if (!beginBusy()) return;
    try {
      const response = (await customerApi.addresses()) as ApiRecord;
      const rows = responseRows(response);
      setAddresses(rows);
      const preferred = rows.find((item) => item.is_default) || rows[0];
      setAddressId(preferred?.id ? Number(preferred.id) : null);
      setStep("address");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load saved addresses");
    } finally {
      endBusy();
    }
  }, [beginBusy, endBusy, navigate]);

  useEffect(() => {
    if (!cartOpen || !checkoutOnOpen) return;
    setCheckoutOnOpen(false);
    void openAddresses();
  }, [cartOpen, checkoutOnOpen, openAddresses, setCheckoutOnOpen]);

  const saveAddress = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const missing = Object.entries(addressForm).find(
      ([name, value]) => name !== "address_line2" && name !== "country" && !value.trim(),
    )?.[0];
    if (missing) {
      toast.error("Complete all required address fields");
      (event.currentTarget.elements.namedItem(missing) as HTMLElement | null)?.focus();
      return;
    }
    if (!beginBusy()) return;
    try {
      const payload = Object.fromEntries(
        Object.entries(addressForm).filter(([, value]) => value.trim()),
      );
      const response = (await customerApi.createAddress(payload)) as ApiRecord;
      const saved = responseData(response);
      const savedId = Number(saved?.id);
      setAddresses((current) =>
        Number.isFinite(savedId) && savedId > 0 ? [...current, saved] : current,
      );
      setAddressId(Number.isFinite(savedId) && savedId > 0 ? savedId : null);
      setAddingAddress(false);
      toast.success("Address saved");
      try {
        const refreshed = responseRows((await customerApi.addresses()) as ApiRecord);
        setAddresses(refreshed);
        if (!Number.isFinite(savedId) || savedId <= 0) {
          const matching = refreshed.find(
            (address) =>
              address.full_name === addressForm.full_name &&
              address.phone === addressForm.phone &&
              address.address_line1 === addressForm.address_line1 &&
              address.postal_code === addressForm.postal_code,
          );
          setAddressId(matching?.id == null ? null : Number(matching.id));
        }
      } catch {
        toast.error("Address was saved, but the saved-address list could not refresh.");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save address");
    } finally {
      endBusy();
    }
  };

  const preview = async () => {
    if (!addressId) {
      toast.error("Choose or add a delivery address");
      return;
    }
    if (!beginBusy()) return;
    try {
      const response = (await customerApi.checkout({
        address_id: addressId,
        coupon_code: coupon.trim() || undefined,
      })) as ApiRecord;
      const data = responseData(response);
      setQuote(data);
      if (data.can_place_order === false || data.can_checkout === false) {
        toast.error("Please resolve the checkout issues shown by the API");
        return;
      }
      setStep("review");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not prepare checkout");
    } finally {
      endBusy();
    }
  };

  const placeOrder = async () => {
    if (!addressId || !quote) return;
    if (orderTotal == null || !Number.isFinite(orderTotal)) {
      toast.error(
        "The API did not return a final order total. Refresh checkout before placing the order.",
      );
      return;
    }
    if (!beginBusy()) return;
    try {
      const response = (await customerApi.placeOrder({
        address_id: addressId,
        payment_method: "cod",
        ...(coupon.trim() ? { coupon_code: coupon.trim() } : {}),
      })) as ApiRecord;
      setOrder(responseData(response));
      setStep("success");
      try {
        await reloadCart();
      } catch {
        toast.error("Order was submitted, but the cart could not refresh.");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Order could not be placed");
    } finally {
      endBusy();
    }
  };

  const close = (open: boolean) => {
    setCartOpen(open);
    if (!open) {
      setCheckoutOnOpen(false);
      setStep("cart");
      setQuote(null);
      setOrder(null);
      setAddingAddress(false);
    }
  };

  const orderTotal = amountFrom(quote, ["grand_total", "total_amount", "total"]);
  const quoteSubtotal = amountFrom(quote, ["subtotal", "subtotal_amount", "items_subtotal"]);
  const quoteDiscount = amountFrom(quote, ["discount_total", "discount_amount", "coupon_discount"]);
  const quoteShipping = amountFrom(quote, [
    "shipping",
    "shipping_amount",
    "shipping_cost",
    "delivery_fee",
  ]);
  const quoteTax = amountFrom(quote, ["tax", "tax_amount", "total_tax"]);
  const quoteItems = responseRows({
    data: quote?.items ?? quote?.line_items ?? quote?.cart?.items,
  });
  const selectedAddress = addresses.find((item) => Number(item.id) === addressId);

  return (
    <Sheet open={cartOpen} onOpenChange={close}>
      <SheetContent className="flex w-full flex-col gap-0 bg-background p-0 sm:max-w-md">
        <div className="space-y-3 border-b border-border bg-card px-5 pb-4 pt-5">
          <div className="flex items-center gap-2 pr-8">
            {step !== "cart" && step !== "success" && (
              <button
                type="button"
                onClick={() => setStep(step === "review" ? "address" : "cart")}
                aria-label="Back"
                className="rounded-full p-1 hover:bg-muted"
              >
                <ArrowLeft className="size-5" />
              </button>
            )}
            <SheetTitle className="font-display text-xl font-extrabold">
              {step === "success"
                ? "Order placed"
                : step === "address"
                  ? "Delivery address"
                  : step === "review"
                    ? "Review checkout"
                    : "Your cart"}
            </SheetTitle>
          </div>
          <SheetDescription>
            {step === "cart"
              ? "Cart items and totals come from your account."
              : "Checkout details are validated by the marketplace API."}
          </SheetDescription>
        </div>
        {step === "success" ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <h3 className="text-2xl font-extrabold">Order submitted</h3>
            <p className="text-sm text-muted-foreground">
              Order {String(order?.order_number || order?.id || "")} was returned by the API.
            </p>
            <Button variant="brand" onClick={() => close(false)}>
              Continue shopping
            </Button>
          </div>
        ) : step === "cart" ? (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {lines.length ? (
                lines.map((line) => (
                  <article key={line.key} className="flex gap-3 rounded-xl bg-card p-3 shadow-card">
                    {line.product.image && (
                      <img
                        src={line.product.image}
                        alt={line.product.name}
                        className="h-24 w-20 shrink-0 rounded-lg object-cover"
                      />
                    )}
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="line-clamp-2 text-sm font-semibold">{line.product.name}</p>
                      {line.size && <p className="text-xs text-muted-foreground">{line.size}</p>}
                      <p className="mt-1 font-extrabold">
                        {formatINR(line.product.price * line.qty)}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            onClick={() => setQty(line.key, line.qty - 1)}
                            className="grid size-8 place-items-center"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm font-bold">{line.qty}</span>
                          <button
                            type="button"
                            disabled={line.qty >= MAX_QTY_PER_LINE}
                            onClick={() => setQty(line.key, line.qty + 1)}
                            className="grid size-8 place-items-center disabled:opacity-40"
                            aria-label="Increase quantity"
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeLine(line.key)}
                          className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
                  <ShoppingBag className="size-10 text-primary" />
                  <h3 className="text-xl font-extrabold">Your cart is empty</h3>
                  <p className="text-sm text-muted-foreground">
                    Sign in and add a product to load your API cart.
                  </p>
                </div>
              )}
            </div>
            {lines.length > 0 && (
              <div className="space-y-3 border-t border-border bg-card px-5 py-4">
                <div className="flex justify-between text-sm">
                  <span>Cart subtotal</span>
                  <strong>{formatINR(totals.subtotal)}</strong>
                </div>
                <Button variant="brand" className="w-full" disabled={busy} onClick={openAddresses}>
                  {busy ? <Loader2 className="animate-spin" /> : null}Continue to checkout
                </Button>
              </div>
            )}
          </>
        ) : step === "address" ? (
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {addresses.map((address) => (
              <label
                key={address.id}
                className="flex cursor-pointer gap-3 rounded-xl border border-border bg-card p-4"
              >
                <input
                  type="radio"
                  checked={addressId === Number(address.id)}
                  onChange={() => setAddressId(Number(address.id))}
                />
                <span className="text-sm">
                  <strong>{address.full_name}</strong>
                  <br />
                  {address.address_line1}
                  {address.address_line2 ? `, ${address.address_line2}` : ""}, {address.city},{" "}
                  {address.state} {address.postal_code}
                  <br />
                  {address.phone}
                </span>
              </label>
            ))}
            {addingAddress ? (
              <form onSubmit={saveAddress} className="space-y-3 rounded-xl bg-card p-4">
                {Object.entries(EMPTY_ADDRESS).map(
                  ([name]) =>
                    name !== "label" && (
                      <label key={name} className="block text-xs font-bold capitalize">
                        {name.replaceAll("_", " ")}
                        {name !== "address_line2" && name !== "country" && <RequiredMark />}
                        <input
                          name={name}
                          required={name !== "address_line2" && name !== "country"}
                          value={addressForm[name as keyof typeof addressForm]}
                          onChange={(event) =>
                            setAddressForm((current) => ({
                              ...current,
                              [name]: event.target.value,
                            }))
                          }
                          className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal"
                        />
                      </label>
                    ),
                )}
                <Button disabled={busy} type="submit">
                  Save address
                </Button>
              </form>
            ) : (
              <Button variant="outline" className="w-full" onClick={() => setAddingAddress(true)}>
                Add address
              </Button>
            )}
            <label className="block text-sm font-semibold">
              Coupon code (optional)
              <input
                value={coupon}
                onChange={(event) => setCoupon(event.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 font-normal"
              />
            </label>
            <Button
              variant="brand"
              className="w-full"
              disabled={busy || !addressId}
              onClick={preview}
            >
              {busy ? <Loader2 className="animate-spin" /> : null}Preview checkout
            </Button>
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            <div className="rounded-xl border border-border bg-card p-4 text-sm">
              <h3 className="mb-2 font-bold">Delivery address</h3>
              <p>{selectedAddress?.full_name}</p>
              <p>
                {selectedAddress?.address_line1}, {selectedAddress?.city}, {selectedAddress?.state}{" "}
                {selectedAddress?.postal_code}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-3 font-bold">Order summary</h3>
              {quoteItems.length > 0 ? (
                <div className="space-y-2">
                  {quoteItems.map((item, index) => {
                    const itemProduct = item.product || item.product_data || {};
                    const name = item.product_name || itemProduct.name || item.name;
                    const quantity = Number(item.quantity);
                    const itemTotal = amountFrom(item, ["line_total", "total", "subtotal"]);
                    const unitPrice = amountFrom(item, ["unit_price", "price"]);
                    return (
                      <div
                        key={item.id ?? `${name ?? "checkout-item"}-${index}`}
                        className="flex justify-between gap-3 border-b border-border pb-2 text-sm last:border-b-0"
                      >
                        <span className="min-w-0">
                          {name && <span className="font-medium">{String(name)}</span>}
                          {Number.isFinite(quantity) && quantity > 0 && (
                            <span className="ml-1 text-muted-foreground">× {quantity}</span>
                          )}
                          {unitPrice != null && !Number.isFinite(itemTotal) && (
                            <span className="ml-2 text-xs text-muted-foreground">
                              {formatINR(unitPrice)} each
                            </span>
                          )}
                        </span>
                        {itemTotal != null && (
                          <strong className="shrink-0">{formatINR(itemTotal)}</strong>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : lines.length > 0 ? (
                <div className="space-y-2">
                  {lines.map((line) => (
                    <div
                      key={line.key}
                      className="flex justify-between gap-3 border-b border-border pb-2 text-sm last:border-b-0"
                    >
                      <span className="min-w-0">
                        {line.product.name}
                        <span className="ml-1 text-muted-foreground">× {line.qty}</span>
                      </span>
                      <strong className="shrink-0">
                        {formatINR(line.product.price * line.qty)}
                      </strong>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  The API did not return checkout item details.
                </p>
              )}
              {(quoteSubtotal != null ||
                quoteDiscount != null ||
                quoteShipping != null ||
                quoteTax != null ||
                orderTotal != null) && (
                <dl className="mt-3 space-y-2 border-t border-border pt-3 text-sm">
                  {quoteSubtotal != null && (
                    <div className="flex justify-between">
                      <dt>Subtotal</dt>
                      <dd>{formatINR(quoteSubtotal)}</dd>
                    </div>
                  )}
                  {quoteDiscount != null && (
                    <div className="flex justify-between">
                      <dt>Discount</dt>
                      <dd>−{formatINR(quoteDiscount)}</dd>
                    </div>
                  )}
                  {quoteShipping != null && (
                    <div className="flex justify-between">
                      <dt>Shipping</dt>
                      <dd>{formatINR(quoteShipping)}</dd>
                    </div>
                  )}
                  {quoteTax != null && (
                    <div className="flex justify-between">
                      <dt>Tax</dt>
                      <dd>{formatINR(quoteTax)}</dd>
                    </div>
                  )}
                  {orderTotal != null && (
                    <div className="flex justify-between border-t border-border pt-2 text-base font-extrabold">
                      <dt>Total</dt>
                      <dd>{formatINR(orderTotal)}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>
            <p className="text-sm text-muted-foreground">Payment method: Cash on delivery</p>
            {orderTotal == null && (
              <p role="alert" className="text-xs font-medium text-destructive">
                The API did not return a final total. Refresh checkout before placing the order.
              </p>
            )}
            <Button
              variant="brand"
              className="w-full"
              disabled={busy || orderTotal == null}
              onClick={placeOrder}
            >
              {busy ? <Loader2 className="animate-spin" /> : null}Place order
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
