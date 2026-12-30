import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowDownToLine,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Heart,
  KeyRound,
  LoaderCircle,
  LogOut,
  MapPin,
  PackageCheck,
  Pencil,
  Plus,
  RefreshCcw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "sonner";

import { CartDrawer } from "@/components/shop/CartDrawer";
import { SiteFooter } from "@/components/shop/SiteFooter";
import { Logo } from "@/components/shop/SiteHeader";
import { WishlistDrawer } from "@/components/shop/WishlistDrawer";
import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { ShopProvider, useShop } from "@/hooks/use-shop";
import {
  customerApi,
  authApi,
  clearToken,
  getToken,
  toStoreProduct,
  type ApiRecord,
} from "@/lib/api";
import { formatINR } from "@/lib/shop";

type TabId = "overview" | "orders" | "addresses" | "wishlist" | "returns";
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

function unwrap(value: ApiRecord): ApiRecord {
  return value?.data?.data ?? value?.data ?? value;
}

function rows(value: ApiRecord): ApiRecord[] {
  const data = unwrap(value);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

function dateLabel(value: unknown) {
  if (!value) return "—";
  const date = new Date(String(value));
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function statusClass(value: unknown) {
  const status = String(value || "pending").toLowerCase();
  if (["delivered", "completed", "paid", "approved"].includes(status))
    return "bg-emerald-50 text-emerald-700";
  if (["cancelled", "failed", "rejected", "refunded"].includes(status))
    return "bg-rose-50 text-rose-700";
  return "bg-amber-50 text-amber-700";
}

function ProfileTopBar({
  user,
  displayName,
  onTab,
}: {
  user: ApiRecord | null;
  displayName: string;
  onTab: (tab: TabId) => void;
}) {
  const navigate = useNavigate();
  const { totals, wishlist, setCartOpen } = useShop();
  const [query, setQuery] = useState("");
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1500px] items-center gap-5 px-4 sm:px-7">
        <Logo />
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void navigate({ to: "/", search: { q: query } });
          }}
          className="relative hidden max-w-[550px] flex-1 md:block"
        >
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for products, categories and more..."
            aria-label="Search marketplace"
            className="h-12 w-full rounded-xl border border-border bg-white pl-12 pr-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </form>
        <nav className="ml-auto flex items-center gap-1 sm:gap-2" aria-label="Account shortcuts">
          <button
            type="button"
            onClick={() => onTab("orders")}
            className="flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm"
          >
            <BriefcaseBusiness className="size-5" />
            <span className="hidden lg:inline">Orders</span>
          </button>
          <button
            type="button"
            onClick={() => onTab("wishlist")}
            className="relative flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm"
          >
            <Heart className="size-5" />
            <span className="hidden lg:inline">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] leading-4 text-white">
                {wishlist.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm"
          >
            <ShoppingCart className="size-5" />
            <span className="hidden lg:inline">Cart</span>
            {totals.itemCount > 0 && (
              <span className="absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] leading-4 text-white">
                {totals.itemCount}
              </span>
            )}
          </button>
          <span className="mx-1 hidden h-8 w-px bg-border sm:block" />
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full px-1 py-1.5 hover:bg-muted sm:px-2">
              <span className="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/15 bg-primary/10 text-xs font-extrabold text-primary">
                {user?.avatar_url || user?.avatar ? (
                  <img
                    src={String(user.avatar_url || user.avatar)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : (
                  initials || <UserRound className="size-4" />
                )}
              </span>
              <span className="hidden max-w-40 text-left sm:block">
                <span className="block truncate text-xs font-bold">{displayName}</span>
                <span className="block truncate text-[10px] text-muted-foreground">
                  {user?.email}
                </span>
              </span>
              <ChevronDown className="hidden size-4 sm:block" />
            </summary>
            <div className="absolute right-0 top-full z-50 mt-2 grid min-w-44 gap-1 rounded-xl border border-border bg-white p-2 shadow-xl">
              <button
                type="button"
                onClick={() => onTab("overview")}
                className="rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
              >
                My profile
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await authApi.logout();
                  } catch {
                    /* Clear local session even if the remote session expired. */
                  }
                  clearToken();
                  await navigate({ to: "/login" });
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-primary hover:bg-muted"
              >
                <LogOut className="size-4" /> Logout
              </button>
            </div>
          </details>
        </nav>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void navigate({ to: "/", search: { q: query } });
        }}
        className="relative px-4 pb-3 md:hidden"
      >
        <Search className="pointer-events-none absolute left-7 top-1/2 size-4 -translate-y-[65%] text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search products"
          aria-label="Search marketplace"
          className="h-10 w-full rounded-full border border-border bg-white pl-10 pr-3 text-sm outline-none focus:border-primary"
        />
      </form>
    </header>
  );
}

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "My account — SDM cart" }] }),
  component: CustomerProfile,
});

function CustomerProfile() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("overview");
  const [user, setUser] = useState<ApiRecord | null>(null);
  const [orders, setOrders] = useState<ApiRecord[]>([]);
  const [addresses, setAddresses] = useState<ApiRecord[]>([]);
  const [wishlist, setWishlist] = useState<ApiRecord[]>([]);
  const [returns, setReturns] = useState<ApiRecord[]>([]);
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileEditing, setProfileEditing] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);
  const [editingAddress, setEditingAddress] = useState<ApiRecord | null>(null);
  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [addressForm, setAddressForm] = useState(EMPTY_ADDRESS);
  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });
  const [profileForm, setProfileForm] = useState({ first_name: "", last_name: "" });
  const [expandedOrder, setExpandedOrder] = useState<ApiRecord | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (!getToken()) {
        await navigate({ to: "/login" });
        return;
      }
      const account = unwrap(await authApi.me());
      const role = String(account?.role || "");
      if (role !== "customer") {
        await navigate({
          to:
            role === "vendor"
              ? "/vendor"
              : role === "admin" || role === "super_admin"
                ? "/admin"
                : "/login",
        });
        return;
      }
      const [orderResponse, addressResponse, wishlistResponse, returnsResponse] = await Promise.all(
        [
          customerApi.orders({ per_page: 20 }),
          customerApi.addresses(),
          customerApi.wishlist(),
          customerApi.returns(),
        ],
      );
      setUser(account);
      setProfileForm({
        first_name: String(account.first_name || ""),
        last_name: String(account.last_name || ""),
      });
      setOrders(rows(orderResponse));
      const orderData = unwrap(orderResponse);
      setOrderCount(
        Number(orderData?.meta?.total ?? orderResponse?.meta?.total ?? rows(orderResponse).length),
      );
      setAddresses(rows(addressResponse));
      setWishlist(rows(wishlistResponse));
      setReturns(rows(returnsResponse));
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : "Could not load your account";
      setError(message);
      if ((cause as ApiRecord)?.status === 401) {
        clearToken();
        await navigate({ to: "/login" });
      }
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const displayName = useMemo(() => {
    const name = [profileForm.first_name, profileForm.last_name].filter(Boolean).join(" ");
    return name || String(user?.name || user?.email || "Customer");
  }, [profileForm.first_name, profileForm.last_name, user]);

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingProfile(true);
    try {
      const response = unwrap(await customerApi.profile(profileForm));
      setUser((current: ApiRecord | null) => ({ ...current, ...response, ...profileForm }));
      setProfileEditing(false);
      toast.success("Profile updated");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not update your profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingPassword(true);
    try {
      await customerApi.changePassword(passwordForm);
      setPasswordForm({ current_password: "", password: "", password_confirmation: "" });
      toast.success("Password changed");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not change your password");
    } finally {
      setSavingPassword(false);
    }
  };

  const startAddress = (address?: ApiRecord) => {
    setEditingAddress(address || null);
    setAddressFormOpen(true);
    setAddressForm(
      address
        ? {
            label: String(address.label || "Home"),
            full_name: String(address.full_name || ""),
            phone: String(address.phone || ""),
            address_line1: String(address.address_line1 || ""),
            address_line2: String(address.address_line2 || ""),
            city: String(address.city || ""),
            state: String(address.state || ""),
            postal_code: String(address.postal_code || ""),
            country: String(address.country || "India"),
          }
        : EMPTY_ADDRESS,
    );
  };

  const saveAddress = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const missing = Object.entries(addressForm).find(
      ([key, value]) => key !== "address_line2" && !value.trim(),
    )?.[0];
    if (missing) {
      toast.error("Complete all required address fields");
      (event.currentTarget.elements.namedItem(missing) as HTMLElement | null)?.focus();
      return;
    }
    setSavingAddress(true);
    try {
      if (editingAddress?.id != null)
        await customerApi.updateAddress(Number(editingAddress.id), addressForm);
      else await customerApi.createAddress(addressForm);
      setEditingAddress(null);
      setAddressFormOpen(false);
      setAddressForm(EMPTY_ADDRESS);
      setAddresses(rows(await customerApi.addresses()));
      toast.success(editingAddress ? "Address updated" : "Address saved");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not save address");
    } finally {
      setSavingAddress(false);
    }
  };

  const deleteAddress = async (address: ApiRecord) => {
    if (address.id == null || !window.confirm("Delete this saved address?")) return;
    try {
      await customerApi.deleteAddress(Number(address.id));
      setAddresses((current) => current.filter((item) => item.id !== address.id));
      toast.success("Address removed");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not remove address");
    }
  };

  const makeDefault = async (address: ApiRecord) => {
    if (address.id == null) return;
    try {
      await customerApi.setDefaultAddress(Number(address.id));
      setAddresses(rows(await customerApi.addresses()));
      toast.success("Default address updated");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not update default address");
    }
  };

  const openOrder = async (order: ApiRecord) => {
    if (order.id == null) {
      setExpandedOrder(order);
      return;
    }
    try {
      setExpandedOrder(unwrap(await customerApi.order(Number(order.id))));
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not load order details");
    }
  };

  const downloadInvoice = async (order: ApiRecord) => {
    if (order.id == null) return;
    try {
      const blob = await customerApi.invoice(Number(order.id));
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `sdm-cart-invoice-${order.order_number || order.id}.html`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Invoice download failed");
    }
  };

  const removeWishlist = async (item: ApiRecord) => {
    const product = item.product || item;
    const id = item.product_id ?? product.id;
    if (id == null) return;
    try {
      await customerApi.removeWishlist(Number(id));
      setWishlist((current) =>
        current.filter((row) => String(row.product_id ?? row.product?.id ?? row.id) !== String(id)),
      );
      toast.success("Removed from wishlist");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Could not remove item");
    }
  };

  const tabs: { id: TabId; label: string; icon: typeof UserRound }[] = [
    { id: "overview", label: "My Profile", icon: UserRound },
    { id: "orders", label: "My orders", icon: PackageCheck },
    { id: "addresses", label: "Addresses", icon: MapPin },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "returns", label: "Returns & Refunds", icon: RefreshCcw },
  ];

  return (
    <ShopProvider>
      <ProfileTopBar user={user} displayName={displayName} onTab={setTab} />
      <main className="min-h-[68vh] bg-[linear-gradient(180deg,#fcf8fd_0%,#fff_56%)]">
        <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-7">
          <div className="grid items-start gap-5 lg:grid-cols-[278px_minmax(0,1fr)]">
            <aside className="h-fit rounded-2xl border border-border bg-white p-3 shadow-card">
              <h2 className="px-3 pb-3 pt-2 font-display text-xl font-extrabold">My Account</h2>
              <nav aria-label="Account sections" className="grid grid-cols-2 gap-1 lg:grid-cols-1">
                {tabs.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    aria-current={tab === id ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-xl border-l-[3px] px-3 py-3 text-left text-sm font-semibold transition ${tab === id ? "border-primary bg-primary/10 text-primary" : "border-transparent text-foreground hover:bg-muted"}`}
                  >
                    <Icon className="size-4" /> {label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await authApi.logout();
                    } catch {
                      /* Clear expired sessions locally. */
                    }
                    clearToken();
                    await navigate({ to: "/login" });
                  }}
                  className="mt-2 flex items-center gap-3 border-t border-border px-3 py-4 text-left text-sm font-bold text-primary hover:text-primary-hover lg:col-auto"
                >
                  <LogOut className="size-4" /> Logout
                </button>
              </nav>
            </aside>

            <div className="min-w-0">
              {user && !loading && (
                <section className="relative mb-5 grid gap-5 overflow-hidden rounded-2xl bg-[linear-gradient(110deg,#8f198b,#bb42ae)] p-5 text-white shadow-card sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
                  <div className="pointer-events-none absolute -right-10 -top-24 size-64 rounded-full border-[30px] border-white/10" />
                  <div className="relative flex min-w-0 items-center gap-4 sm:gap-6">
                    <span className="grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/80 bg-white/20 text-2xl font-extrabold sm:size-28">
                      {user.avatar_url || user.avatar ? (
                        <img
                          src={String(user.avatar_url || user.avatar)}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        displayName
                          .split(/\s+/)
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")
                          .toUpperCase()
                      )}
                    </span>
                    <div className="min-w-0">
                      <h1 className="truncate font-display text-2xl font-extrabold sm:text-3xl">
                        {displayName}
                      </h1>
                      <p className="mt-2 truncate text-sm text-white/90">
                        {user.email || ""}
                        {user.phone ? ` · ${user.phone}` : ""}
                      </p>
                    </div>
                  </div>
                  <div className="relative grid grid-cols-2 gap-5 border-t border-white/20 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                    {user.created_at && (
                      <div className="min-w-28">
                        <p className="text-xs text-white/75">Member since</p>
                        <p className="mt-1 font-display text-lg font-bold">
                          {new Date(String(user.created_at)).toLocaleDateString("en-IN", {
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    )}
                    <div className="min-w-24">
                      <p className="text-xs text-white/75">Total orders</p>
                      <p className="mt-1 font-display text-lg font-bold">{orderCount}</p>
                    </div>
                  </div>
                </section>
              )}
              <section className="min-w-0 space-y-5">
                {loading ? (
                  <div className="grid min-h-64 place-items-center rounded-2xl border border-border bg-card">
                    <LoaderCircle
                      className="size-7 animate-spin text-primary"
                      aria-label="Loading profile"
                    />
                  </div>
                ) : error ? (
                  <div
                    className="rounded-2xl border border-destructive/30 bg-card p-6"
                    role="alert"
                  >
                    <p className="font-semibold text-destructive">{error}</p>
                    <Button className="mt-4" variant="outline" onClick={() => void reload()}>
                      Retry
                    </Button>
                  </div>
                ) : (
                  <>
                    {tab === "overview" && (
                      <div className="grid items-start gap-5 xl:grid-cols-[1.35fr_.75fr]">
                        <div className="space-y-5">
                          <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                            <div className="mb-5 flex items-center justify-between gap-3">
                              <div>
                                <h2 className="inline-flex items-center gap-2 font-display text-xl font-extrabold">
                                  <UserRound className="size-5 text-primary" /> Personal Information
                                </h2>
                              </div>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  if (profileEditing) {
                                    setProfileForm({
                                      first_name: String(user?.first_name || ""),
                                      last_name: String(user?.last_name || ""),
                                    });
                                  }
                                  setProfileEditing((editing) => !editing);
                                }}
                              >
                                <Pencil className="size-3.5" /> {profileEditing ? "Cancel" : "Edit"}
                              </Button>
                            </div>
                            <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2">
                              {[
                                { key: "first_name", label: "First name" },
                                { key: "last_name", label: "Last name" },
                              ].map(({ key, label }) => (
                                <label
                                  key={key}
                                  className="space-y-1.5 text-xs font-bold text-foreground"
                                >
                                  {label} <RequiredMark />
                                  <input
                                    required
                                    readOnly={!profileEditing}
                                    value={profileForm[key as keyof typeof profileForm]}
                                    onChange={(event) =>
                                      setProfileForm((current) => ({
                                        ...current,
                                        [key]: event.target.value,
                                      }))
                                    }
                                    className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none read-only:bg-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/10"
                                  />
                                </label>
                              ))}
                              <label className="space-y-1.5 text-xs font-bold text-foreground">
                                Phone number
                                <input
                                  readOnly
                                  value={String(user?.phone || "")}
                                  className="h-11 w-full rounded-xl border border-input bg-muted/60 px-3 text-sm font-normal text-muted-foreground"
                                />
                              </label>
                              <label className="space-y-1.5 text-xs font-bold text-foreground">
                                Email address
                                <input
                                  readOnly
                                  value={String(user?.email || "")}
                                  className="h-11 w-full rounded-xl border border-input bg-muted/60 px-3 text-sm font-normal text-muted-foreground"
                                />
                              </label>
                              {profileEditing && (
                                <div className="sm:col-span-2">
                                  <Button type="submit" variant="brand" disabled={savingProfile}>
                                    {savingProfile ? (
                                      <LoaderCircle className="animate-spin" />
                                    ) : (
                                      <Check />
                                    )}{" "}
                                    Save profile
                                  </Button>
                                </div>
                              )}
                            </form>
                          </section>
                          <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                            <div className="mb-4 flex items-center justify-between gap-3">
                              <h2 className="inline-flex items-center gap-2 font-display text-xl font-extrabold">
                                <MapPin className="size-5 text-primary" /> Saved Addresses
                              </h2>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setTab("addresses");
                                  startAddress();
                                }}
                              >
                                <Plus className="size-4" /> Add new
                              </Button>
                            </div>
                            {addresses.length ? (
                              <div className="space-y-2">
                                {addresses.slice(0, 3).map((address) => (
                                  <div
                                    key={address.id}
                                    className="flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 text-xs"
                                  >
                                    <MapPin className="size-4 shrink-0 text-primary" />
                                    <span className="min-w-0 flex-1">
                                      <strong className="mr-2">{address.label || "Address"}</strong>
                                      {[
                                        address.address_line1,
                                        address.city,
                                        address.state,
                                        address.postal_code,
                                      ]
                                        .filter(Boolean)
                                        .join(", ")}
                                    </span>
                                    {address.is_default && (
                                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
                                        Default
                                      </span>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setTab("addresses");
                                        startAddress(address);
                                      }}
                                      aria-label="Edit address"
                                      className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
                                    >
                                      <Pencil className="size-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="rounded-xl border border-dashed border-border p-4 text-xs text-muted-foreground">
                                No saved addresses yet. Add one for checkout.
                              </p>
                            )}
                          </section>
                        </div>
                        <div className="space-y-5">
                          <section className="min-h-[280px] rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                            <h2 className="inline-flex items-center gap-2 font-display text-xl font-extrabold">
                              <ShieldCheck className="size-5 text-primary" /> Account Security
                            </h2>
                            <button
                              type="button"
                              onClick={() => setPasswordOpen((open) => !open)}
                              className="mt-4 flex w-full items-center justify-between border-b border-border py-3 text-left text-sm font-semibold"
                            >
                              <span className="inline-flex items-center gap-3">
                                <KeyRound className="size-4 text-primary" /> Change Password
                              </span>
                              <ChevronDown
                                className={`size-4 transition ${passwordOpen ? "rotate-180" : ""}`}
                              />
                            </button>
                            {passwordOpen && (
                              <div className="pt-4">
                                <form onSubmit={savePassword} className="grid gap-4">
                                  {[
                                    { key: "current_password", label: "Current password" },
                                    { key: "password", label: "New password" },
                                    { key: "password_confirmation", label: "Confirm new password" },
                                  ].map(({ key, label }) => (
                                    <label key={key} className="space-y-1.5 text-xs font-bold">
                                      {label} <RequiredMark />
                                      <input
                                        type="password"
                                        required
                                        minLength={8}
                                        autoComplete="new-password"
                                        value={passwordForm[key as keyof typeof passwordForm]}
                                        onChange={(event) =>
                                          setPasswordForm((current) => ({
                                            ...current,
                                            [key]: event.target.value,
                                          }))
                                        }
                                        className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
                                      />
                                    </label>
                                  ))}
                                  <div>
                                    <Button
                                      type="submit"
                                      variant="outline"
                                      disabled={savingPassword}
                                    >
                                      {savingPassword ? (
                                        <LoaderCircle className="animate-spin" />
                                      ) : null}{" "}
                                      Update password
                                    </Button>
                                  </div>
                                </form>
                              </div>
                            )}
                          </section>
                        </div>
                      </div>
                    )}

                    {tab === "orders" && (
                      <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                        <div className="mb-5">
                          <h2 className="font-display text-xl font-extrabold">Order history</h2>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Orders returned by your account API.
                          </p>
                        </div>
                        {orders.length ? (
                          <div className="space-y-3">
                            {orders.map((order) => (
                              <article
                                key={order.id ?? order.order_number}
                                className="rounded-xl border border-border p-4"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                  <div>
                                    <p className="text-sm font-extrabold">
                                      Order {order.order_number || order.id}
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                      Placed {dateLabel(order.created_at || order.placed_at)}
                                    </p>
                                  </div>
                                  <span
                                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${statusClass(order.status)}`}
                                  >
                                    {String(order.status || "pending").replaceAll("_", " ")}
                                  </span>
                                </div>
                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                                  <div>
                                    <span className="text-xs text-muted-foreground">Total </span>
                                    <strong className="text-sm">
                                      {formatINR(
                                        Number(
                                          order.total ??
                                            order.total_amount ??
                                            order.grand_total ??
                                            0,
                                        ),
                                      )}
                                    </strong>
                                    <span className="ml-3 text-xs text-muted-foreground">
                                      Payment:{" "}
                                      {String(
                                        order.payment_status || order.payment_method || "—",
                                      ).replaceAll("_", " ")}
                                    </span>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button
                                      size="sm"
                                      variant="outline"
                                      onClick={() => void openOrder(order)}
                                    >
                                      View order
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => void downloadInvoice(order)}
                                      aria-label="Download invoice"
                                    >
                                      <ArrowDownToLine className="size-4" />
                                    </Button>
                                  </div>
                                </div>
                              </article>
                            ))}
                          </div>
                        ) : (
                          <EmptyState
                            title="No orders yet"
                            detail="Orders placed with this account will appear here."
                          />
                        )}
                      </section>
                    )}

                    {tab === "addresses" && (
                      <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <h2 className="font-display text-xl font-extrabold">Saved addresses</h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                              Manage delivery addresses for checkout.
                            </p>
                          </div>
                          <Button variant="brand" size="sm" onClick={() => startAddress()}>
                            <Plus className="size-4" /> Add address
                          </Button>
                        </div>
                        {addressFormOpen && (
                          <form
                            onSubmit={saveAddress}
                            className="mb-5 grid gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:grid-cols-2"
                          >
                            {Object.entries(addressForm).map(([key, value]) => (
                              <label
                                key={key}
                                className={`space-y-1 text-xs font-bold capitalize ${key === "address_line1" || key === "address_line2" ? "sm:col-span-2" : ""}`}
                              >
                                {key.replaceAll("_", " ")}
                                {key !== "address_line2" && <RequiredMark />}
                                <input
                                  name={key}
                                  required={key !== "address_line2"}
                                  value={value}
                                  onChange={(event) =>
                                    setAddressForm((current) => ({
                                      ...current,
                                      [key]: event.target.value,
                                    }))
                                  }
                                  className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm font-normal"
                                />
                              </label>
                            ))}
                            <div className="flex gap-2 sm:col-span-2">
                              <Button type="submit" size="sm" disabled={savingAddress}>
                                {savingAddress ? <LoaderCircle className="animate-spin" /> : null}
                                Save address
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setAddressFormOpen(false);
                                  setEditingAddress(null);
                                }}
                              >
                                Cancel
                              </Button>
                            </div>
                          </form>
                        )}
                        {addresses.length ? (
                          <div className="grid gap-3 sm:grid-cols-2">
                            {addresses.map((address) => (
                              <article
                                key={address.id}
                                className="rounded-xl border border-border p-4"
                              >
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <p className="font-bold">
                                      {address.label || "Address"}{" "}
                                      {address.is_default && (
                                        <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                                          Default
                                        </span>
                                      )}
                                    </p>
                                    <p className="mt-2 text-sm font-semibold">
                                      {address.full_name}
                                    </p>
                                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                      {[
                                        address.address_line1,
                                        address.address_line2,
                                        address.city,
                                        address.state,
                                        address.postal_code,
                                        address.country,
                                      ]
                                        .filter(Boolean)
                                        .join(", ")}
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                      {address.phone}
                                    </p>
                                  </div>
                                  <MapPin className="size-4 shrink-0 text-primary" />
                                </div>
                                <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3">
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => startAddress(address)}
                                  >
                                    <Pencil className="size-3.5" /> Edit
                                  </Button>
                                  {!address.is_default && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => void makeDefault(address)}
                                    >
                                      Set default
                                    </Button>
                                  )}
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="text-destructive hover:text-destructive"
                                    onClick={() => void deleteAddress(address)}
                                  >
                                    <Trash2 className="size-3.5" /> Delete
                                  </Button>
                                </div>
                              </article>
                            ))}
                          </div>
                        ) : (
                          !addressFormOpen && (
                            <EmptyState
                              title="No saved addresses"
                              detail="Add an address to use it during checkout."
                            />
                          )
                        )}
                      </section>
                    )}

                    {tab === "wishlist" && (
                      <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                        <div className="mb-5">
                          <h2 className="font-display text-xl font-extrabold">Your wishlist</h2>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Saved products returned by your account API.
                          </p>
                        </div>
                        {wishlist.length ? (
                          <div className="grid gap-3 sm:grid-cols-2">
                            {wishlist.map((item) => {
                              const product = toStoreProduct((item.product || item) as ApiRecord);
                              return (
                                <article
                                  key={item.id ?? product.id}
                                  className="flex gap-3 rounded-xl border border-border p-3"
                                >
                                  {product.image && (
                                    <img
                                      src={product.image}
                                      alt={product.name}
                                      className="size-20 shrink-0 rounded-lg bg-muted object-cover"
                                    />
                                  )}
                                  <div className="flex min-w-0 flex-1 flex-col">
                                    <p className="line-clamp-2 text-sm font-bold">{product.name}</p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                      {product.categoryLabel}
                                    </p>
                                    <p className="mt-auto pt-2 text-sm font-extrabold">
                                      {formatINR(product.price)}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => void removeWishlist(item)}
                                    className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                                    aria-label={`Remove ${product.name} from wishlist`}
                                  >
                                    <Heart className="size-4 fill-current" />
                                  </button>
                                </article>
                              );
                            })}
                          </div>
                        ) : (
                          <EmptyState
                            title="Your wishlist is empty"
                            detail="Items you save from the catalog will appear here."
                          />
                        )}
                      </section>
                    )}

                    {tab === "returns" && (
                      <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
                        <div className="mb-5">
                          <h2 className="inline-flex items-center gap-2 font-display text-xl font-extrabold">
                            <RefreshCcw className="size-5 text-primary" /> Returns & Refunds
                          </h2>
                          <p className="mt-1 text-xs text-muted-foreground">
                            Request status and refund details returned by the marketplace API.
                          </p>
                        </div>
                        {returns.length ? (
                          <div className="space-y-3">
                            {returns.map((item) => (
                              <article
                                key={item.id ?? `${item.order_id}-${item.created_at}`}
                                className="rounded-xl border border-border p-4"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                  <div>
                                    <p className="text-sm font-bold">
                                      {item.product_name ||
                                        item.order_item?.product?.name ||
                                        item.order_number ||
                                        `Return request ${item.id ?? ""}`}
                                    </p>
                                    <p className="mt-1 text-xs text-muted-foreground">
                                      Order{" "}
                                      {item.order_number ||
                                        item.order?.order_number ||
                                        item.order_id ||
                                        "—"}{" "}
                                      · {dateLabel(item.created_at)}
                                    </p>
                                  </div>
                                  <span
                                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${statusClass(item.status)}`}
                                  >
                                    {String(item.status || "pending").replaceAll("_", " ")}
                                  </span>
                                </div>
                                <div className="mt-3 grid gap-2 border-t border-border pt-3 text-xs sm:grid-cols-2">
                                  <p>
                                    <span className="font-bold">Reason: </span>
                                    {item.reason || item.customer_reason || "—"}
                                  </p>
                                  <p>
                                    <span className="font-bold">Refund amount: </span>
                                    {item.refund_amount == null
                                      ? "—"
                                      : formatINR(Number(item.refund_amount))}
                                  </p>
                                </div>
                              </article>
                            ))}
                          </div>
                        ) : (
                          <EmptyState
                            title="No return requests"
                            detail="Return requests associated with your orders will appear here."
                          />
                        )}
                      </section>
                    )}
                  </>
                )}
              </section>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
      <CartDrawer />
      <WishlistDrawer />
      {expandedOrder && (
        <OrderDialog order={expandedOrder} onClose={() => setExpandedOrder(null)} />
      )}
    </ShopProvider>
  );
}

function EmptyState({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="grid min-h-44 place-items-center rounded-xl border border-dashed border-border px-5 py-10 text-center">
      <div>
        <PackageCheck className="mx-auto size-8 text-primary/60" />
        <h3 className="mt-3 text-sm font-bold">{title}</h3>
        <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
      </div>
    </div>
  );
}

function OrderDialog({ order, onClose }: { order: ApiRecord; onClose: () => void }) {
  const itemRows = rows({ data: order.items || order.order_items || order.vendor_orders });
  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-dialog-title"
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-primary">Order details</p>
            <h2 id="order-dialog-title" className="mt-1 font-display text-2xl font-extrabold">
              Order {order.order_number || order.id}
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Placed {dateLabel(order.created_at || order.placed_at)}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-muted/50 p-4 text-sm">
          <p>
            <span className="block text-[10px] font-bold uppercase text-muted-foreground">
              Order status
            </span>
            <span className="capitalize">{String(order.status || "—").replaceAll("_", " ")}</span>
          </p>
          <p>
            <span className="block text-[10px] font-bold uppercase text-muted-foreground">
              Payment status
            </span>
            <span className="capitalize">
              {String(order.payment_status || order.payment_method || "—").replaceAll("_", " ")}
            </span>
          </p>
          <p>
            <span className="block text-[10px] font-bold uppercase text-muted-foreground">
              Total
            </span>
            {formatINR(Number(order.total ?? order.total_amount ?? order.grand_total ?? 0))}
          </p>
          <p>
            <span className="block text-[10px] font-bold uppercase text-muted-foreground">
              Tracking
            </span>
            {order.tracking_number || order.tracking_code || "—"}
          </p>
        </div>
        <h3 className="mb-3 mt-5 text-sm font-extrabold">Items returned by the API</h3>
        {itemRows.length ? (
          <div className="space-y-2">
            {itemRows.map((item, index) => (
              <div
                key={item.id ?? index}
                className="flex justify-between gap-3 rounded-lg border border-border p-3 text-sm"
              >
                <span>
                  {item.product_name || item.name || item.product?.name || "Order item"}{" "}
                  <span className="text-xs text-muted-foreground">× {item.quantity || 1}</span>
                </span>
                <strong>
                  {formatINR(Number(item.total ?? item.line_total ?? item.price ?? 0))}
                </strong>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
            The API did not include item details for this order.
          </p>
        )}
        {order.shipping_address && (
          <div className="mt-4 rounded-lg border border-border p-4 text-sm">
            <h3 className="mb-1 font-bold">Delivery address</h3>
            <p>
              {[
                order.shipping_address.full_name,
                order.shipping_address.address_line1,
                order.shipping_address.city,
                order.shipping_address.state,
                order.shipping_address.postal_code,
              ]
                .filter(Boolean)
                .join(", ")}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
