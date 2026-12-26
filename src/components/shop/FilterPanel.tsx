import { Star } from "lucide-react";
import type { ReactNode } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import type { Category, CategoryId, Product } from "@/lib/catalog";
import {
  activeFilterCount,
  DISCOUNT_OPTIONS,
  EMPTY_FILTERS,
  PRICE_RANGES,
  RATING_OPTIONS,
  type Filters,
  type PriceRangeId,
} from "@/lib/shop";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  filters: Filters;
  onChange: (next: Filters) => void;
  categories: Category[];
  products: Product[];
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-b border-border py-4 last:border-b-0">
      <h4 className="mb-3 font-sans text-xs font-bold uppercase tracking-wider text-foreground">
        {title}
      </h4>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
        active
          ? "border-primary bg-primary-soft text-primary"
          : "border-border bg-card text-foreground hover:border-primary/50",
      )}
    >
      {children}
    </button>
  );
}

export function FilterPanel({ filters, onChange, categories, products }: FilterPanelProps) {
  const countByCategory = products.reduce<Record<string, number>>((acc, product) => {
    if (product.category) acc[product.category] = (acc[product.category] ?? 0) + 1;
    return acc;
  }, {});
  const availableCategories = categories.filter(
    (category) => (countByCategory[category.slug] ?? countByCategory[category.id] ?? 0) > 0,
  );
  const toggleCategory = (id: CategoryId) =>
    onChange({
      ...filters,
      categories: filters.categories.includes(id)
        ? filters.categories.filter((c) => c !== id)
        : [...filters.categories, id],
    });

  const togglePrice = (id: PriceRangeId) =>
    onChange({
      ...filters,
      priceRanges: filters.priceRanges.includes(id)
        ? filters.priceRanges.filter((r) => r !== id)
        : [...filters.priceRanges, id],
    });

  const count = activeFilterCount(filters);
  return (
    <div>
      <div className="flex items-center justify-between pb-2">
        <h3 className="text-lg font-extrabold text-foreground">Filters</h3>
        {count > 0 && (
          <button
            type="button"
            onClick={() => onChange({ ...EMPTY_FILTERS, query: filters.query })}
            className="cursor-pointer text-xs font-bold uppercase tracking-wide text-primary hover:underline"
          >
            Clear all ({count})
          </button>
        )}
      </div>

      <Section title="Category">
        <div className="scrollbar-none flex gap-2 overflow-x-auto pb-1">
          {availableCategories.map((c) => {
            const id = `cat-${c.slug}`;
            return (
              <label
                key={c.slug}
                htmlFor={id}
                className={cn(
                  "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition",
                  filters.categories.includes(c.slug)
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-border bg-card text-foreground hover:border-primary/50",
                )}
              >
                <Checkbox
                  id={id}
                  checked={filters.categories.includes(c.slug)}
                  onCheckedChange={() => toggleCategory(c.slug)}
                  className="sr-only"
                />
                {c.label}
                <span className="text-[10px] text-muted-foreground">
                  {countByCategory[c.slug] ?? countByCategory[c.id] ?? 0}
                </span>
              </label>
            );
          })}
        </div>
      </Section>

      <Section title="Price">
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map((r) => (
            <Chip
              key={r.id}
              active={filters.priceRanges.includes(r.id)}
              onClick={() => togglePrice(r.id)}
            >
              {r.label}
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Customer Rating">
        <div className="flex flex-wrap gap-2">
          {RATING_OPTIONS.map((r) => (
            <Chip
              key={r}
              active={filters.minRating === r}
              onClick={() =>
                onChange({ ...filters, minRating: filters.minRating === r ? null : r })
              }
            >
              {r.toFixed(1)}
              <Star className="size-3 fill-marigold text-marigold" /> & above
            </Chip>
          ))}
        </div>
      </Section>

      <Section title="Discount">
        <div className="flex flex-wrap gap-2">
          {DISCOUNT_OPTIONS.map((d) => (
            <Chip
              key={d}
              active={filters.minDiscount === d}
              onClick={() =>
                onChange({ ...filters, minDiscount: filters.minDiscount === d ? null : d })
              }
            >
              {d}% or more
            </Chip>
          ))}
        </div>
      </Section>
    </div>
  );
}
