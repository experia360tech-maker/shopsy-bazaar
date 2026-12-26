import { ChevronDown, Heart, LogIn, LogOut, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { useShop } from "@/hooks/use-shop";
import type { Category } from "@/lib/catalog";
import { authApi, clearToken, getToken, type ApiRecord } from "@/lib/api";

export type PillId = string;

interface SiteHeaderProps {
  query: string;
  onQueryChange: (q: string) => void;
  activePill: PillId | null;
  onPillSelect: (id: PillId) => void;
  categories: Category[];
}

function CounterBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span
      key={count}
      className="animate-pop absolute -right-1 -top-1 grid min-w-[17px] place-items-center rounded-full bg-primary px-1 text-[10px] font-extrabold leading-[17px] text-primary-foreground ring-2 ring-white"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}

export function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Shopsy Bazaar home">
      <span className="grid size-8 place-items-center rounded-full bg-hero font-display text-base font-extrabold text-primary-foreground shadow-brand sm:size-9 sm:text-lg">
        S
      </span>
      <span className="font-display text-lg font-extrabold leading-none tracking-tight text-foreground sm:text-xl">
        shopsy<span className="text-marigold-deep">bazaar</span>
      </span>
    </Link>
  );
}

export function SiteHeader({ query, onQueryChange, onPillSelect, categories }: SiteHeaderProps) {
  const { totals, wishlist, setCartOpen, setWishlistOpen } = useShop();
  const [account, setAccount] = useState<ApiRecord | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (getToken())
      authApi
        .me()
        .then(setAccount)
        .catch(() => {
          clearToken();
          setAccount(null);
        });
  }, []);

  const signOut = async () => {
    try {
      if (getToken()) await authApi.logout();
    } catch {
      /* Clear stale local session below. */
    }
    clearToken();
    setAccount(null);
    toast("Signed out");
  };

  const searchBox = (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="relative w-full"
    >
      <Search className="pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-muted-foreground" />
      <input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search the marketplace"
        aria-label="Search products"
        className="h-10 w-full rounded-full border border-border bg-white pl-10 pr-10 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted"
        >
          <X className="size-4" />
        </button>
      )}
    </form>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 shadow-[0_2px_10px_#21102a0a] backdrop-blur">
      <div className="mx-auto flex h-[62px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6">
        <Logo />
        <nav className="ml-2 hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          <Link
            to="/"
            className="rounded-full bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary"
          >
            Home
          </Link>
          <a
            href="#products"
            className="rounded-full px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted"
          >
            Products
          </a>
          <details className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted">
              Categories <ChevronDown className="size-3.5 transition group-open:rotate-180" />
            </summary>
            <div className="absolute left-0 top-full z-50 mt-2 grid min-w-52 gap-1 rounded-2xl border border-border bg-white p-2 shadow-xl">
              {categories.length ? (
                categories.slice(0, 8).map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => onPillSelect(category.slug)}
                    className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-primary/5 hover:text-primary"
                  >
                    {category.label}
                  </button>
                ))
              ) : (
                <p className="px-3 py-2 text-xs text-muted-foreground">
                  Categories will appear when the catalog loads.
                </p>
              )}
            </div>
          </details>
        </nav>

        <div className="hidden min-w-0 flex-1 lg:block xl:max-w-[260px]">{searchBox}</div>
        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label={searchOpen ? "Close search" : "Open search"}
            className="grid size-9 place-items-center rounded-full text-foreground hover:bg-muted lg:hidden"
          >
            <Search className="size-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Wishlist${wishlist.length ? `, ${wishlist.length} items` : ""}`}
            className="relative grid size-9 place-items-center rounded-full text-foreground hover:bg-muted"
          >
            <Heart className="size-[19px]" />
            <CounterBadge count={wishlist.length} />
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Cart${totals.itemCount ? `, ${totals.itemCount} items` : ""}`}
            className="relative grid size-9 place-items-center rounded-full text-foreground hover:bg-muted"
          >
            <ShoppingBag className="size-[19px]" />
            <CounterBadge count={totals.itemCount} />
          </button>
          <span className="mx-1 hidden h-7 w-px bg-border sm:block" />
          {account ? (
            <>
              {account.role === "customer" && (
                <Link
                  to="/profile"
                  className="grid size-9 place-items-center rounded-full text-foreground hover:bg-muted sm:hidden"
                  aria-label="My profile"
                >
                  <UserRound className="size-[19px]" />
                </Link>
              )}
              <div className="group relative hidden sm:block">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-full px-2 py-1.5 text-left hover:bg-muted"
                  aria-label="Account menu"
                >
                  <span className="grid size-8 place-items-center rounded-full border border-border bg-white text-foreground">
                    <UserRound className="size-4" />
                  </span>
                  <span className="hidden max-w-32 leading-tight lg:block">
                    <span className="block truncate text-xs font-bold">
                      {account.first_name || account.name || "Account"}
                    </span>
                    <span className="block truncate text-[10px] text-muted-foreground">
                      {account.email || "Signed in"}
                    </span>
                  </span>
                  <ChevronDown className="hidden size-3.5 lg:block" />
                </button>
                <div className="invisible absolute right-0 top-full z-50 mt-1 min-w-48 translate-y-1 rounded-xl border border-border bg-white p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {account.role === "customer" && (
                    <Link
                      to="/profile"
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                    >
                      My profile
                    </Link>
                  )}
                  {(account.role === "admin" || account.role === "super_admin") && (
                    <Link
                      to="/admin/$section"
                      params={{ section: "dashboard" }}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                    >
                      Admin dashboard
                    </Link>
                  )}
                  {account.role === "vendor" && (
                    <Link
                      to="/vendor/$section"
                      params={{ section: "dashboard" }}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                    >
                      Vendor dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={signOut}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                  >
                    <LogOut className="size-4" /> Sign out
                  </button>
                </div>
              </div>
            </>
          ) : (
            <Link
              to="/login"
              className="grid size-9 place-items-center rounded-full text-foreground hover:bg-muted"
              aria-label="Sign in"
            >
              <LogIn className="size-[19px]" />
            </Link>
          )}
        </div>
      </div>
      {searchOpen && <div className="border-t border-border px-4 py-2 lg:hidden">{searchBox}</div>}
    </header>
  );
}
