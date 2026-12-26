import {
  Heart,
  Layers3,
  Minus,
  PackageCheck,
  Plus,
  ShoppingCart,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useShop } from "@/hooks/use-shop";
import { publicApi, toStoreProduct, type ApiRecord } from "@/lib/api";
import type { Product } from "@/lib/catalog";
import { MAX_QTY_PER_LINE } from "@/lib/shop";
import { cn } from "@/lib/utils";

import { PriceBlock, RatingRow } from "./product-bits";

export function QuickViewModal() {
  const {
    quickView,
    openQuickView,
    addToCart,
    toggleWishlist,
    isWishlisted,
    setCartOpen,
    setCheckoutOnOpen,
  } = useShop();
  const [size, setSize] = useState<string | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [detail, setDetail] = useState<Product | null>(null);
  const [rawDetail, setRawDetail] = useState<ApiRecord | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    setDetail(null);
    setRawDetail(null);
    setSelectedVariant(null);
    setSelectedImage("");
    setQuantity(1);
    setAddingToCart(false);
    setSizeError(false);
    if (!quickView?.slug) return;
    let active = true;
    publicApi
      .product(quickView.slug)
      .then((response: ApiRecord) => {
        const raw = response?.data?.data || response?.data || response;
        if (active && raw?.id != null) {
          setRawDetail(raw);
          setDetail(toStoreProduct(raw));
        }
      })
      .catch((error) =>
        toast.error(error instanceof Error ? error.message : "Product details unavailable"),
      );
    return () => {
      active = false;
    };
  }, [quickView]);

  const product = detail?.id === quickView?.id ? detail : quickView;
  const gallery = useMemo(() => {
    if (!product) return [];
    const variantImages = product.variants?.map((variant) => variant.image) || [];
    return [
      ...new Set(
        [...(product.images || []), product.image, ...variantImages].filter(
          (image): image is string => Boolean(image),
        ),
      ),
    ];
  }, [product]);

  useEffect(() => {
    setSizeError(false);
    setSize(product && product.sizes.length === 1 ? (product.sizes[0] ?? null) : null);
    setSelectedVariant(null);
    setSelectedImage(product?.image || "");
  }, [product]);

  if (!product) return null;
  const saved = isWishlisted(product.id);
  const selected = product.variants?.find((variant) => variant.id === selectedVariant);
  const activeImage = selected?.image || selectedImage || product.image;
  const hasOptions = Boolean(product.variants?.length || product.sizes.length);
  const hasColorOptions = Boolean(product.variants?.some((variant) => variant.color));
  const availableStock = selected?.stock ?? product.stock;
  const maxQuantity =
    availableStock == null || !Number.isFinite(availableStock)
      ? MAX_QTY_PER_LINE
      : Math.max(0, Math.min(MAX_QTY_PER_LINE, availableStock));
  const canAddProduct =
    maxQuantity > 0 &&
    (product.variants?.length
      ? selected
        ? selected.inStock
        : product.variants.some((variant) => variant.inStock)
      : product.inStock);
  const fields = [
    { label: "SKU", value: product.code },
    { label: "Category", value: product.categoryLabel },
    { label: "Brand", value: rawDetail?.brand },
    { label: "Fabric", value: rawDetail?.material || product.fabric },
    { label: "Length", value: rawDetail?.length },
    { label: "Pattern", value: rawDetail?.pattern },
    { label: "Availability", value: product.inStock ? "In stock" : "Out of stock" },
  ].filter((field) => field.value != null && String(field.value).trim());

  const handleAdd = async (goToCart: boolean) => {
    const variant = product.variants?.find((item) => item.id === selectedVariant);
    if (
      (product.variants?.length && !variant) ||
      (product.sizes.length > 0 && !product.variants?.length && !size)
    ) {
      setSizeError(true);
      return;
    }
    if ((variant ? !variant.inStock : !product.inStock) || quantity > maxQuantity) {
      toast.error("This option is out of stock");
      return;
    }
    const chosen: Product = variant
      ? {
          ...product,
          id: variant.id,
          price: variant.price ?? product.price,
          mrp: variant.mrp ?? product.mrp,
          image: variant.image || product.image,
          inStock: variant.inStock,
        }
      : product;
    setAddingToCart(true);
    try {
      const added = await addToCart(chosen, variant?.label || size || "", quantity);
      if (added) {
        openQuickView(null);
        if (goToCart) {
          setCheckoutOnOpen(true);
          setCartOpen(true);
        }
      }
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <Dialog open={!!quickView} onOpenChange={(open) => !open && openQuickView(null)}>
      <DialogContent className="max-h-[94vh] w-[96vw] max-w-[1320px] overflow-y-auto border-0 bg-card p-0 shadow-2xl sm:rounded-[1.6rem]">
        <div className="grid min-h-0 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,.97fr)]">
          <section className="grid gap-3 bg-[#faf7fa] p-3 sm:grid-cols-[68px_minmax(0,1fr)] sm:gap-4 sm:p-5 lg:min-h-[min(78vh,760px)] lg:p-5">
            {gallery.length > 1 && (
              <div className="order-2 flex gap-2 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden">
                {gallery.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    aria-label={`Show product image ${index + 1}`}
                    aria-pressed={activeImage === image}
                    className={cn(
                      "h-[72px] w-[62px] shrink-0 overflow-hidden rounded-xl border-2 bg-white transition sm:h-[86px] sm:w-[68px]",
                      activeImage === image
                        ? "border-primary ring-2 ring-primary/10"
                        : "border-transparent hover:border-primary/40",
                    )}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
            <div className="relative order-1 h-[min(58vh,560px)] min-h-[320px] overflow-hidden rounded-2xl bg-muted sm:order-2 lg:h-[min(78vh,760px)]">
              {activeImage ? (
                <img
                  src={activeImage}
                  alt={product.name}
                  className="absolute inset-0 h-full w-full object-contain sm:object-cover"
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">
                  Product image unavailable
                </div>
              )}
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white/95 text-foreground shadow-md hover:text-primary"
              >
                <Heart className={cn("size-5", saved && "fill-primary text-primary")} />
              </button>
            </div>
          </section>

          <section className="flex min-w-0 flex-col gap-4 p-5 sm:p-7 lg:max-h-[min(82vh,790px)] lg:overflow-y-auto lg:pr-8">
            <div className="pr-8">
              <p className="text-xs font-extrabold uppercase tracking-wide text-primary">
                {[product.categoryLabel, product.code].filter(Boolean).join(" · ")}
              </p>
              <DialogTitle className="mt-1 font-display text-2xl font-extrabold leading-tight text-foreground sm:text-3xl">
                {product.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground">
                {product.supplier ? (
                  <>
                    Sold by{" "}
                    <span className="font-semibold text-foreground">{product.supplier}</span>
                  </>
                ) : (
                  "Product details from the marketplace catalog"
                )}
              </DialogDescription>
            </div>

            {(product.rating > 0 || product.reviews > 0) && (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <RatingRow product={product} />
                {rawDetail?.sold_count != null && (
                  <span className="text-sm text-muted-foreground">
                    {String(rawDetail.sold_count)} sold
                  </span>
                )}
              </div>
            )}

            <PriceBlock
              product={
                selected
                  ? {
                      ...product,
                      price: selected.price ?? product.price,
                      mrp: selected.mrp ?? product.mrp,
                    }
                  : product
              }
              size="lg"
            />

            {hasOptions && (
              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-sm font-extrabold text-foreground">
                    {hasColorOptions ? "Color / Variant" : "Choose an option"}
                  </p>
                  {sizeError && (
                    <p className="text-xs font-semibold text-destructive" role="alert">
                      Select an option to continue
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.variants?.length
                    ? product.variants.map((variant, index) => {
                        const label =
                          variant.label || variant.color || variant.size || `Option ${index + 1}`;
                        const chosen = selectedVariant === variant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            disabled={
                              !variant.inStock || (variant.stock != null && variant.stock <= 0)
                            }
                            onClick={() => {
                              setSelectedVariant(variant.id);
                              setSize(variant.label);
                              setSelectedImage(variant.image || product.image);
                              if (variant.stock != null || product.stock != null) {
                                setQuantity((current) =>
                                  Math.max(
                                    1,
                                    Math.min(
                                      current,
                                      variant.stock ?? product.stock ?? MAX_QTY_PER_LINE,
                                      MAX_QTY_PER_LINE,
                                    ),
                                  ),
                                );
                              }
                              setSizeError(false);
                            }}
                            aria-pressed={chosen}
                            className={cn(
                              "group relative overflow-hidden rounded-xl border-2 bg-white transition disabled:cursor-not-allowed disabled:opacity-45",
                              variant.image ? "h-[76px] w-[68px]" : "min-h-10 rounded-full px-4",
                              chosen
                                ? "border-primary ring-2 ring-primary/10"
                                : "border-border hover:border-primary/50",
                            )}
                          >
                            {variant.image ? (
                              <>
                                <img
                                  src={variant.image}
                                  alt={label}
                                  className="h-full w-full object-cover"
                                />
                                <span className="sr-only">{label}</span>
                              </>
                            ) : (
                              <span className="text-xs font-bold">{label}</span>
                            )}
                            {chosen && (
                              <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-white">
                                <span className="text-[10px]">✓</span>
                              </span>
                            )}
                          </button>
                        );
                      })
                    : product.sizes.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSize(option);
                            setSizeError(false);
                          }}
                          aria-pressed={size === option}
                          className={cn(
                            "min-w-12 rounded-full border px-4 py-2 text-sm font-bold",
                            size === option
                              ? "border-primary bg-primary text-white"
                              : "border-border hover:border-primary",
                          )}
                        >
                          {option}
                        </button>
                      ))}
                </div>
              </div>
            )}

            {fields.length > 0 && (
              <div className="rounded-2xl bg-primary/5 p-4">
                <h3 className="mb-3 inline-flex items-center gap-2 font-display text-base font-extrabold">
                  <Layers3 className="size-4 text-primary" /> Product Details
                </h3>
                <dl className="grid gap-x-5 gap-y-2 text-sm sm:grid-cols-2">
                  {fields.map(({ label, value }) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-[11px] text-muted-foreground">{label}</dt>
                      <dd className="truncate font-semibold text-foreground">{String(value)}</dd>
                    </div>
                  ))}
                </dl>
                {product.details.length > 0 && (
                  <ul className="mt-3 space-y-1 border-t border-primary/10 pt-3 text-xs leading-relaxed text-muted-foreground">
                    {product.details.map((line, index) => (
                      <li key={`${index}-${line}`}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {product.freeDelivery && (
              <div className="flex items-center gap-3 rounded-xl bg-primary/5 px-4 py-3 text-sm font-semibold">
                <Truck className="size-5 text-primary" /> Free delivery available for this product
              </div>
            )}
            {!product.freeDelivery && (
              <div className="flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3 text-xs text-muted-foreground">
                <PackageCheck className="size-4 shrink-0 text-primary" /> Availability and
                fulfillment details are provided by the marketplace.
              </div>
            )}

            <div className="mt-auto grid gap-3 pt-1 sm:grid-cols-[150px_1fr_1fr] sm:items-end">
              <label className="text-xs font-bold">
                Quantity
                <span className="mt-1 flex h-12 items-center justify-between rounded-xl border border-border bg-white px-2">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    aria-label="Decrease quantity"
                    className="grid size-8 place-items-center rounded-lg hover:bg-muted disabled:opacity-40"
                  >
                    <Minus className="size-4" />
                  </button>
                  <span className="text-sm font-extrabold">{quantity}</span>
                  <button
                    type="button"
                    disabled={quantity >= maxQuantity}
                    onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
                    aria-label="Increase quantity"
                    className="grid size-8 place-items-center rounded-lg hover:bg-muted disabled:opacity-40"
                  >
                    <Plus className="size-4" />
                  </button>
                </span>
              </label>
              <Button
                variant="brand-outline"
                size="lg"
                className="h-12 rounded-full"
                disabled={!canAddProduct || addingToCart}
                onClick={() => void handleAdd(false)}
              >
                <ShoppingCart className="size-4" /> {addingToCart ? "Adding…" : "Add to Cart"}
              </Button>
              <Button
                variant="brand"
                size="lg"
                className="h-12 rounded-full"
                disabled={!canAddProduct || addingToCart}
                onClick={() => void handleAdd(true)}
              >
                <Zap className="size-4 fill-current" /> Buy Now
              </Button>
            </div>
          </section>
        </div>
      </DialogContent>
    </Dialog>
  );
}
