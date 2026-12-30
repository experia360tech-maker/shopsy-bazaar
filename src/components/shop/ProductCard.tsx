import { memo } from "react";
import { Heart, ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { defaultSize, useShop } from "@/hooks/use-shop";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { FreeDeliveryPill, PriceBlock, RatingRow } from "./product-bits";

export const ProductCard = memo(function ProductCard({ product }: { product: Product }) {
  const { isWishlisted, toggleWishlist, addToCart, openQuickView } = useShop();
  const saved = isWishlisted(product.id);
  const canOpenOrAdd = product.variants?.length
    ? product.variants.some(
        (variant) => variant.inStock && (variant.stock == null || variant.stock > 0),
      )
    : product.inStock && (product.stock == null || product.stock > 0);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <button
        type="button"
        onClick={() => openQuickView(product)}
        className="relative block h-60 w-full cursor-pointer overflow-hidden bg-muted text-left sm:h-72 xl:h-80"
        aria-label={`Quick view ${product.name}`}
      >
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span className="absolute inset-x-0 bottom-0 translate-y-full bg-primary/90 py-2 text-center text-xs font-bold uppercase tracking-wider text-primary-foreground transition-transform duration-300 group-hover:translate-y-0">
          Quick View
        </span>
      </button>

      <button
        type="button"
        onClick={() => toggleWishlist(product)}
        aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={saved}
        className="absolute right-2 top-2 grid size-9 cursor-pointer place-items-center rounded-full bg-card/90 shadow-sm backdrop-blur transition-transform hover:scale-110"
      >
        <Heart
          key={String(saved)}
          className={cn(
            "size-[18px]",
            saved ? "animate-pop fill-primary text-primary" : "text-foreground",
          )}
        />
      </button>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="line-clamp-1 font-sans text-sm font-medium tracking-normal text-muted-foreground">
          <button
            type="button"
            className="text-left hover:text-primary"
            onClick={() => openQuickView(product)}
          >
            {product.name}
          </button>
        </h3>
        <PriceBlock product={product} />
        {product.freeDelivery && <FreeDeliveryPill />}
        {(product.rating > 0 || product.reviews > 0) && <RatingRow product={product} />}
        <Button
          variant="brand-outline"
          size="sm"
          className="mt-auto w-full"
          disabled={!canOpenOrAdd}
          onClick={() => {
            if (product.variants?.length || product.sizes.length > 1) openQuickView(product);
            else void addToCart(product, defaultSize(product));
          }}
        >
          <ShoppingCart /> Add to Cart
        </Button>
      </div>
    </article>
  );
});
