import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
} from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useState } from "react";

import { CartDrawer } from "@/components/shop/CartDrawer";
import { FilterPanel } from "@/components/shop/FilterPanel";
import { HeroBanner } from "@/components/shop/HeroBanner";
import { ProductCard } from "@/components/shop/ProductCard";
import { QuickViewModal } from "@/components/shop/QuickViewModal";
import { SiteFooter } from "@/components/shop/SiteFooter";
import { SiteHeader, type PillId } from "@/components/shop/SiteHeader";
import { WishlistDrawer } from "@/components/shop/WishlistDrawer";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { ShopProvider } from "@/hooks/use-shop";
import { STOREFRONT_MENU, type Product } from "@/lib/catalog";
import { publicApi, toStoreProduct, type ApiRecord } from "@/lib/api";
import {
  activeFilterCount,
  EMPTY_FILTERS,
  filterProducts,
  SORT_OPTIONS,
  sortProducts,
  type Filters,
  type SortId,
} from "@/lib/shop";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } =>
    typeof search["q"] === "string" ? { q: search["q"] } : {},
  head: () => ({
    meta: [
      { title: "SDM cart Marketplace" },
      { name: "description", content: "Browse products from the SDM cart marketplace." },
      { property: "og:title", content: "SDM cart Marketplace" },
      { property: "og:description", content: "Browse marketplace products and shop online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function menuParams(id: string, page: number, perPage: number) {
  if (id === "new-arrivals") return { per_page: perPage, page };
  if (id === "sale") return { sale: 1, per_page: perPage, page };
  const category = id === "accessories" ? "jewellery" : id;
  return { category, per_page: perPage, page };
}

async function fetchMenuPage(id: string, page: number, perPage: number, signal?: AbortSignal) {
  const params = menuParams(id, page, perPage);
  const response =
    id === "new-arrivals"
      ? await publicApi.latestArrivals(params, signal)
      : await publicApi.products(params, signal);
  const payload = response as ApiRecord;
  return {
    rows: Array.isArray(payload?.data) ? payload.data : [],
    lastPage: Math.max(1, Number(payload?.meta?.last_page || 1)),
  };
}

async function fetchAllProducts(
  id: string,
  onPage: (rows: ApiRecord[]) => void,
  signal: AbortSignal,
) {
  const perPage = 50;
  const first = await fetchMenuPage(id, 1, perPage, signal);
  onPage(first.rows);
  const lastPage = first.lastPage;
  const pageBatchSize = 4;
  for (let page = 2; page <= lastPage; page += pageBatchSize) {
    const batch = await Promise.all(
      Array.from({ length: Math.min(pageBatchSize, lastPage - page + 1) }, (_, offset) =>
        fetchMenuPage(id, page + offset, perPage, signal),
      ),
    );
    onPage(batch.flatMap((response) => response.rows));
  }
}

function HomeTrust() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-5 sm:px-6">
      <section className="py-8 sm:py-10">
        <h2 className="text-center font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Why shop <span className="text-primary">SDM cart?</span>
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-2">
          {[
            {
              icon: BadgeCheck,
              title: "Marketplace catalog",
              subtitle: "Products from multiple sellers",
            },
            { icon: Sparkles, title: "Current listings", subtitle: "Availability from the API" },
            { icon: Tag, title: "Product details", subtitle: "Prices and options shown" },
            { icon: ShieldCheck, title: "Secure account", subtitle: "Sign in for your orders" },
          ].map(({ icon: Icon, title, subtitle }) => (
            <div
              key={title}
              className="flex items-center gap-3 border-border px-2 sm:border-r sm:px-4 last:sm:border-r-0"
            >
              <Icon className="size-6 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-extrabold text-foreground sm:text-sm">{title}</p>
                <p className="text-[10px] leading-relaxed text-muted-foreground sm:text-xs">
                  {subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function CategoryShelves({ onSelect }: { onSelect: (id: PillId) => void }) {
  const [shelves, setShelves] = useState<Record<string, Product[]>>({});
  useEffect(() => {
    let active = true;
    Promise.all(
      STOREFRONT_MENU.map(async ({ id }) => {
        const { rows } = await fetchMenuPage(id, 1, 4);
        return [id, rows.map((row: ApiRecord) => toStoreProduct(row))] as const;
      }),
    )
      .then((entries) => {
        if (active) setShelves(Object.fromEntries(entries));
      })
      .catch(() => {
        if (active) setShelves({});
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 pb-8 pt-8 sm:px-6 sm:pt-10">
      {STOREFRONT_MENU.map(({ id, label }) => {
        const products = shelves[id] || [];
        if (!products.length) return null;
        return (
          <section key={id} aria-labelledby={`shelf-${id}`}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2
                id={`shelf-${id}`}
                className="font-display text-xl font-extrabold text-foreground sm:text-2xl"
              >
                {label}
              </h2>
              <button
                type="button"
                onClick={() => onSelect(id)}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-primary hover:underline sm:text-sm"
              >
                View all <ArrowRight className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function Index() {
  const { q = "" } = Route.useSearch();
  const [filters, setFilters] = useState<Filters>(() => ({ ...EMPTY_FILTERS, query: q }));
  const [sort, setSort] = useState<SortId>("relevance");
  const [products, setProducts] = useState<Product[]>([]);
  const [activePill, setActivePill] = useState<PillId>("new-arrivals");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [visibleCount, setVisibleCount] = useState(24);
  const deferredFilters = useDeferredValue(filters);
  const deferredSort = useDeferredValue(sort);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    let firstPageLoaded = false;
    setLoading(true);
    setLoadError("");
    setCatalogLoading(true);
    setCatalogError("");
    setProducts([]);
    const productsTask = fetchAllProducts(
      activePill,
      (rows) => {
        if (!active) return;
        const converted = rows
          .filter((row) => row?.id != null && row?.name && row?.price != null)
          .map((row) => toStoreProduct(row));
        setProducts((current) => (firstPageLoaded ? [...current, ...converted] : converted));
        if (!firstPageLoaded) {
          firstPageLoaded = true;
          setLoading(false);
        }
      },
      controller.signal,
    );
    productsTask
      .then(() => {
        if (!active) return;
        setCatalogLoading(false);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message = error instanceof Error ? error.message : "Marketplace API unavailable";
        if (firstPageLoaded) setCatalogError(message);
        else setLoadError(message);
        setLoading(false);
        setCatalogLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [activePill]);

  const results = useMemo(
    () =>
      sortProducts(filterProducts(products, { ...deferredFilters, categories: [] }), deferredSort),
    [deferredFilters, deferredSort, products],
  );
  const visibleResults = results.slice(0, visibleCount);
  const filterCount = activeFilterCount(filters);

  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const selectPill = (id: PillId) => {
    if (!STOREFRONT_MENU.some((item) => item.id === id)) return;
    setActivePill(id);
    setVisibleCount(24);
    setFilters((f) => ({ ...f, categories: [], maxPrice: null }));
    scrollToProducts();
  };

  const heading = STOREFRONT_MENU.find((item) => item.id === activePill)?.label || "Products";

  return (
    <ShopProvider>
      <div className="min-h-screen bg-background">
        <SiteHeader
          query={filters.query}
          onQueryChange={(query) => {
            setVisibleCount(24);
            setFilters((f) => ({ ...f, query }));
          }}
          activePill={activePill}
          onPillSelect={selectPill}
        />

        <main>
          <HeroBanner product={products[0]} />
          <CategoryShelves onSelect={selectPill} />

          <section
            id="products"
            className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-2 sm:px-6 sm:pt-1"
          >
            <div className="flex gap-6">
              <aside className="sticky top-20 hidden h-fit w-[220px] shrink-0 rounded-2xl border border-border bg-card p-4 shadow-card xl:block">
                <FilterPanel
                  filters={filters}
                  onChange={(next) => {
                    setVisibleCount(24);
                    setFilters(next);
                  }}
                />
              </aside>

              <div className="min-w-0 flex-1">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                      {heading}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {loading
                        ? "We’re loading products from the marketplace. This may take a moment."
                        : catalogLoading
                          ? `${results.length} products loaded so far`
                          : `${results.length} ${results.length === 1 ? "product" : "products"} in the live catalog`}
                      {filters.query.trim() && (
                        <>
                          {" "}
                          for “
                          <span className="font-semibold text-foreground">
                            {filters.query.trim()}
                          </span>
                          ”
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" className="h-10 rounded-full bg-card xl:hidden">
                          <SlidersHorizontal /> Filters
                          {filterCount > 0 && (
                            <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                              {filterCount}
                            </span>
                          )}
                        </Button>
                      </SheetTrigger>
                      <SheetContent
                        side="left"
                        className="w-[85%] overflow-y-auto bg-card xl:hidden"
                      >
                        <SheetTitle className="sr-only">Filters</SheetTitle>
                        <SheetDescription className="sr-only">
                          Narrow down products
                        </SheetDescription>
                        <FilterPanel
                          filters={filters}
                          onChange={(next) => {
                            setVisibleCount(24);
                            setFilters(next);
                          }}
                        />
                      </SheetContent>
                    </Sheet>
                    <Select
                      value={sort}
                      onValueChange={(value) => {
                        setVisibleCount(24);
                        setSort(value as SortId);
                      }}
                    >
                      <SelectTrigger
                        className="h-10 w-[190px] rounded-full bg-card"
                        aria-label="Sort by"
                      >
                        <span className="text-muted-foreground">Sort:</span>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {SORT_OPTIONS.map((o) => (
                          <SelectItem key={o.id} value={o.id}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {loading ? (
                  <div role="status" aria-live="polite" aria-label="Loading products">
                    <span className="sr-only">
                      We’re loading products from the marketplace. This may take a moment.
                    </span>
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
                    >
                      {Array.from({ length: 8 }, (_, index) => (
                        <article
                          key={index}
                          className="overflow-hidden rounded-xl border border-border bg-card p-0 shadow-card"
                        >
                          <Skeleton className="h-60 w-full rounded-none sm:h-72 xl:h-80" />
                          <div className="space-y-3 p-3">
                            <Skeleton className="h-4 w-4/5" />
                            <Skeleton className="h-5 w-2/3" />
                            <Skeleton className="h-3 w-1/2" />
                            <Skeleton className="h-9 w-full rounded-md" />
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                ) : loadError ? (
                  <div className="rounded-2xl border border-destructive/30 bg-card px-6 py-12 text-center">
                    <h3 className="text-xl font-extrabold">Marketplace unavailable</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{loadError}</p>
                    <Button
                      variant="brand"
                      className="mt-4"
                      onClick={() => window.location.reload()}
                    >
                      Retry
                    </Button>
                  </div>
                ) : results.length === 0 ? (
                  <section
                    key="empty-results"
                    className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center"
                    aria-live="polite"
                  >
                    <h3 className="text-xl font-extrabold text-foreground">0 matches found</h3>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Try a different search or remove a few filters to see more styles.
                    </p>
                    <Button
                      variant="brand"
                      onClick={() => {
                        setVisibleCount(24);
                        setFilters(EMPTY_FILTERS);
                      }}
                    >
                      Reset filters
                    </Button>
                  </section>
                ) : (
                  <div
                    key="product-results"
                    className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4"
                  >
                    {visibleResults.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
                {catalogLoading && !loading && (
                  <p className="mt-4 text-center text-xs text-muted-foreground" role="status">
                    Loading more of the catalog. Search results and counts will update as it loads.
                  </p>
                )}
                {catalogError && (
                  <p className="mt-4 text-center text-xs text-destructive" role="alert">
                    Some catalog pages could not load: {catalogError}
                  </p>
                )}
                {!loading && visibleResults.length < results.length && (
                  <div className="mt-6 flex justify-center">
                    <Button
                      variant="outline"
                      onClick={() => setVisibleCount((current) => current + 24)}
                    >
                      Load 24 more products
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </section>
          <HomeTrust />
        </main>

        <SiteFooter />
        <QuickViewModal />
        <CartDrawer />
        <WishlistDrawer />
      </div>
    </ShopProvider>
  );
}
