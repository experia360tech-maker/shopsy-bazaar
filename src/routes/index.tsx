import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  ChevronDown,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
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
import { ShopProvider } from "@/hooks/use-shop";
import type { Category, Product } from "@/lib/catalog";
import { publicApi, toStoreProduct, type ApiRecord } from "@/lib/api";
import {
  activeFilterCount,
  BUDGET_STORE_MAX,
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

function pillFromFilters(f: Filters): PillId | null {
  if (f.maxPrice === BUDGET_STORE_MAX && f.categories.length === 0) return "under-299";
  if (f.maxPrice !== null) return null;
  if (f.categories.length === 0) return "all";
  if (f.categories.length === 1) return f.categories[0] ?? null;
  return null;
}

async function fetchAllProducts(onPage: (rows: ApiRecord[]) => void, signal: AbortSignal) {
  const perPage = 50;
  type ProductPage = { data?: ApiRecord[]; meta?: { last_page?: number } };
  const first = (await publicApi.products({ per_page: perPage, page: 1 }, signal)) as ProductPage;
  onPage(Array.isArray(first?.data) ? first.data : []);
  const lastPage = Math.max(1, Number(first?.meta?.last_page || 1));
  const pageBatchSize = 4;
  for (let page = 2; page <= lastPage; page += pageBatchSize) {
    const batch = await Promise.all(
      Array.from(
        { length: Math.min(pageBatchSize, lastPage - page + 1) },
        (_, offset) =>
          publicApi.products(
            { per_page: perPage, page: page + offset },
            signal,
          ) as Promise<ProductPage>,
      ),
    );
    onPage(batch.flatMap((response) => (Array.isArray(response?.data) ? response.data : [])));
  }
}

function CategoryRibbon({
  categories,
  activePill,
  onSelect,
}: {
  categories: Category[];
  activePill: PillId | null;
  onSelect: (id: PillId) => void;
}) {
  const icons = [Layers3, Sparkles, Store, Tag, Boxes];
  const visibleCategories = categories.slice(0, 5);
  return (
    <nav
      aria-label="Browse categories"
      className="scrollbar-none mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-4 sm:px-6 sm:py-5"
    >
      {[
        { id: "all", label: "All" },
        ...visibleCategories.map((category) => ({ id: category.slug, label: category.label })),
      ].map((item, index) => {
        const Icon = icons[index % icons.length] ?? Layers3;
        const active = activePill === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            aria-pressed={active}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition sm:px-5 sm:py-2.5 sm:text-sm ${active ? "border-primary bg-primary text-primary-foreground shadow-brand" : "border-border bg-white text-foreground hover:border-primary/40 hover:text-primary"}`}
          >
            {index > 0 && <Icon className="size-4 text-primary" />}
            {item.label}
          </button>
        );
      })}
      {categories.length > 5 && (
        <details className="relative shrink-0">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-bold text-foreground hover:border-primary/40 sm:px-5 sm:py-2.5 sm:text-sm">
            More <ChevronDown className="size-4" />
          </summary>
          <div className="absolute right-0 top-full z-20 mt-2 grid min-w-48 gap-1 rounded-xl border border-border bg-white p-2 shadow-xl">
            {categories.slice(5).map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => onSelect(category.slug)}
                className="rounded-lg px-3 py-2 text-left text-sm hover:bg-primary/5 hover:text-primary"
              >
                {category.label}
              </button>
            ))}
          </div>
        </details>
      )}
    </nav>
  );
}

function FeaturedCategories({
  categories,
  products,
  onSelect,
}: {
  categories: Category[];
  products: Product[];
  onSelect: (id: PillId) => void;
}) {
  const cards = categories
    .map((category) => ({
      category,
      product: products.find((item) => item.category === category.slug && item.image),
    }))
    .filter((item) => item.product)
    .slice(0, 3);
  if (!cards.length) return null;
  return (
    <section
      aria-label="Featured categories"
      className="mx-auto grid max-w-7xl gap-3 px-4 pb-7 sm:grid-cols-3 sm:px-6"
    >
      {cards.map(({ category, product }, index) => (
        <button
          key={category.slug}
          type="button"
          onClick={() => onSelect(category.slug)}
          className={`group relative flex h-32 overflow-hidden rounded-2xl text-left sm:h-36 ${index === 1 ? "bg-[#f9e5dd]" : index === 2 ? "bg-[#f2e6f8]" : "bg-[#fbe8e2]"}`}
        >
          <span className="relative z-10 flex w-[61%] flex-col items-start justify-center gap-2 p-4 sm:p-5">
            <span className="line-clamp-2 font-display text-lg font-extrabold leading-tight text-foreground sm:text-xl">
              {category.label}
            </span>
            <span className="text-[11px] font-medium text-foreground/75">
              Explore the collection
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold text-primary-foreground">
              Shop category <ArrowRight className="size-3" />
            </span>
          </span>
          <span className="absolute inset-y-0 right-0 w-[49%] overflow-hidden">
            <img
              src={product?.image}
              alt={product?.name || category.label}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/10" />
          </span>
        </button>
      ))}
    </section>
  );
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

function Index() {
  const { q = "" } = Route.useSearch();
  const [filters, setFilters] = useState<Filters>(() => ({ ...EMPTY_FILTERS, query: q }));
  const [sort, setSort] = useState<SortId>("relevance");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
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
    const productsTask = fetchAllProducts((rows) => {
      if (!active) return;
      const converted = rows
        .filter((row) => row?.id != null && row?.name && row?.price != null)
        .map((row) => toStoreProduct(row));
      setProducts((current) => (firstPageLoaded ? [...current, ...converted] : converted));
      if (!firstPageLoaded) {
        firstPageLoaded = true;
        setLoading(false);
      }
    }, controller.signal);
    Promise.allSettled([productsTask, publicApi.categories()]).then(
      ([productResult, categoryResult]) => {
        if (!active) return;
        if (productResult.status === "rejected") {
          const message =
            productResult.reason instanceof Error
              ? productResult.reason.message
              : "Marketplace API unavailable";
          if (firstPageLoaded) setCatalogError(message);
          else setLoadError(message);
          setLoading(false);
          setCatalogLoading(false);
          return;
        }
        const categoryResponse: ApiRecord =
          categoryResult.status === "fulfilled" ? categoryResult.value : null;
        const categoryRows: ApiRecord[] = Array.isArray(categoryResponse?.data)
          ? categoryResponse.data
          : [];
        const flatten = (rows: ApiRecord[], parentId: string | null = null): Category[] =>
          rows.flatMap((row) => {
            const current: Category = {
              id: String(row.id ?? ""),
              slug: String(row.slug ?? ""),
              label: String(row.name ?? ""),
              parentId,
            };
            return [
              current,
              ...flatten(Array.isArray(row.children) ? row.children : [], current.id),
            ];
          });
        if (active) {
          setCategories(
            flatten(categoryRows).filter((category) => category.slug && category.label),
          );
          setLoading(false);
          setCatalogLoading(false);
        }
      },
    );
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    if (loading || loadError) return;
    const availableCategoryIds = new Set(
      categories
        .filter((category) =>
          products.some(
            (product) => product.category === category.slug || product.category === category.id,
          ),
        )
        .map((category) => category.slug),
    );
    setFilters((current) => {
      const nextCategories = current.categories.filter((category) =>
        availableCategoryIds.has(category),
      );
      return nextCategories.length === current.categories.length
        ? current
        : { ...current, categories: nextCategories };
    });
  }, [categories, loadError, loading, products]);

  const results = useMemo(
    () => sortProducts(filterProducts(products, deferredFilters), deferredSort),
    [deferredFilters, deferredSort, products],
  );
  const visibleResults = results.slice(0, visibleCount);
  const activePill = pillFromFilters(filters);
  const filterCount = activeFilterCount(filters);

  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const selectPill = (id: PillId) => {
    setVisibleCount(24);
    setFilters((f) => ({
      ...f,
      categories: id === "all" || id === "under-299" ? [] : [id],
      maxPrice: id === "under-299" ? BUDGET_STORE_MAX : null,
    }));
    scrollToProducts();
  };

  const heading =
    activePill === "under-299"
      ? "Under ₹299 Store"
      : activePill && activePill !== "all"
        ? (categories.find((c) => c.slug === activePill)?.label ?? "Products")
        : "Products For You";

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
          categories={categories}
        />

        <main>
          <HeroBanner product={products[0]} />
          <CategoryRibbon categories={categories} activePill={activePill} onSelect={selectPill} />
          <FeaturedCategories categories={categories} products={products} onSelect={selectPill} />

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
                  categories={categories}
                  products={products}
                />
              </aside>

              <div className="min-w-0 flex-1">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                      {heading}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {catalogLoading
                        ? `${results.length} loaded ${results.length === 1 ? "product" : "products"}`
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
                          categories={categories}
                          products={products}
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
                  <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center text-sm text-muted-foreground">
                    Loading products from the marketplace…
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
