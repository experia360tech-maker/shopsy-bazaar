import { createFileRoute } from "@tanstack/react-router";
import { SearchX, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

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
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShopProvider } from "@/hooks/use-shop";
import type { Category, Product } from "@/lib/catalog";
import { publicApi, toStoreProduct } from "@/lib/api";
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
  head: () => ({
    meta: [
      { title: "Shopsy Bazaar Marketplace" },
      { name: "description", content: "Browse products from the Shopsy Bazaar marketplace." },
      { property: "og:title", content: "Shopsy Bazaar Marketplace" },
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

async function fetchAllProducts() {
  const perPage = 50;
  const first = await publicApi.products({ per_page: perPage, page: 1 }) as any;
  const lastPage = Math.max(1, Number(first?.meta?.last_page || 1));
  const rest = await Promise.all(Array.from({ length: lastPage - 1 }, (_, index) => publicApi.products({ per_page: perPage, page: index + 2 }) as Promise<any>));
  return [first, ...rest].flatMap((response) => Array.isArray(response?.data) ? response.data : []);
}

function Index() {
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState<SortId>("relevance");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError("");
    Promise.allSettled([fetchAllProducts(), publicApi.categories()]).then(([productResult, categoryResult]) => {
      if (productResult.status === "rejected") throw productResult.reason;
      const categoryResponse: any = categoryResult.status === "fulfilled" ? categoryResult.value : null;
      const productRows = productResult.value;
      const categoryRows = Array.isArray(categoryResponse?.data) ? categoryResponse.data : [];
      const flatten = (rows: any[], parentId: string | null = null): Category[] => rows.flatMap((row: any) => {
        const current: Category = { id: String(row.id ?? ""), slug: String(row.slug ?? ""), label: String(row.name ?? ""), parentId };
        return [current, ...flatten(Array.isArray(row.children) ? row.children : [], current.id)];
      });
      if (active) {
        setProducts(productRows.filter((row: any) => row?.id != null && row?.name && row?.price != null).map((row: any) => toStoreProduct(row)));
        setCategories(flatten(categoryRows).filter((category) => category.slug && category.label));
        setLoading(false);
      }
    }).catch((error) => {
      if (active) {
        setLoadError(error instanceof Error ? error.message : "Marketplace API unavailable");
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  const results = useMemo(() => sortProducts(filterProducts(products, filters), sort), [filters, products, sort]);
  const activePill = pillFromFilters(filters);
  const filterCount = activeFilterCount(filters);

  const scrollToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const selectPill = (id: PillId) => {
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
          onQueryChange={(query) => setFilters((f) => ({ ...f, query }))}
          activePill={activePill}
          onPillSelect={selectPill}
          categories={categories}
        />

        <main>
          <HeroBanner onShopNow={scrollToProducts} product={products[0]} />

          <section id="products" className="mx-auto max-w-7xl scroll-mt-36 px-4 pt-10">
            <div className="flex gap-6">
              <aside className="sticky top-36 hidden h-fit w-64 shrink-0 rounded-2xl border border-border bg-card p-5 shadow-card lg:block">
                <FilterPanel filters={filters} onChange={setFilters} categories={categories} products={products} />
              </aside>

              <div className="min-w-0 flex-1">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">{heading}</h2>
                    <p className="text-sm text-muted-foreground">
                      {results.length} {results.length === 1 ? "product" : "products"}
                      {filters.query.trim() && (
                        <>
                          {" "}for “<span className="font-semibold text-foreground">{filters.query.trim()}</span>”
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" className="h-10 rounded-full bg-card lg:hidden">
                          <SlidersHorizontal /> Filters
                          {filterCount > 0 && (
                            <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                              {filterCount}
                            </span>
                          )}
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left" className="w-[85%] overflow-y-auto bg-card">
                        <SheetTitle className="sr-only">Filters</SheetTitle>
                        <SheetDescription className="sr-only">Narrow down products</SheetDescription>
                        <FilterPanel filters={filters} onChange={setFilters} categories={categories} products={products} />
                      </SheetContent>
                    </Sheet>
                    <Select value={sort} onValueChange={(v) => setSort(v as SortId)}>
                      <SelectTrigger className="h-10 w-[190px] rounded-full bg-card" aria-label="Sort by">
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

                {loading ? <div className="rounded-2xl border border-border bg-card px-6 py-16 text-center text-sm text-muted-foreground">Loading products from the marketplace…</div> : loadError ? (
                  <div className="rounded-2xl border border-destructive/30 bg-card px-6 py-12 text-center"><h3 className="text-xl font-extrabold">Marketplace unavailable</h3><p className="mt-2 text-sm text-muted-foreground">{loadError}</p><Button variant="brand" className="mt-4" onClick={() => window.location.reload()}>Retry</Button></div>
                ) : results.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-16 text-center">
                    <SearchX className="size-10 text-muted-foreground" />
                    <h3 className="text-xl font-extrabold text-foreground">No products match</h3>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Try a different search or remove a few filters to see more styles.
                    </p>
                    <Button variant="brand" onClick={() => setFilters(EMPTY_FILTERS)}>
                      Reset filters
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                    {results.map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
        <QuickViewModal />
        <CartDrawer />
        <WishlistDrawer />
      </div>
    </ShopProvider>
  );
}
