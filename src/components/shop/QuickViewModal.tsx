import { Heart, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useShop } from "@/hooks/use-shop";
import { publicApi, toStoreProduct } from "@/lib/api";
import type { Product } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { PriceBlock, RatingRow } from "./product-bits";

export function QuickViewModal() {
  const { quickView, openQuickView, addToCart, toggleWishlist, isWishlisted, setCartOpen } =
    useShop();
  const [size, setSize] = useState<string | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [detail, setDetail] = useState<Product | null>(null);
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    setDetail(null);
    setSelectedVariant(null);
    setSizeError(false);
    if (!quickView?.slug) return;
    let active = true;
    publicApi.product(quickView.slug).then((response: any) => {
      const raw = response?.data || response;
      if (active && raw?.id != null) setDetail(toStoreProduct(raw));
    }).catch((error) => toast.error(error instanceof Error ? error.message : "Product details unavailable"));
    return () => { active = false; };
  }, [quickView]);

  const product = detail?.id === quickView?.id ? detail : quickView;

  useEffect(() => {
    setSizeError(false);
    setSize(product && product.sizes.length === 1 ? (product.sizes[0] ?? null) : null);
    setSelectedVariant(product?.variants?.find((variant) => variant.id === product.id)?.id || null);
  }, [product]);

  if (!product) return null;
  const saved = isWishlisted(product.id);
  const categoryLabel = product.categoryLabel;

  const handleAdd = (goToCart: boolean) => {
    const variant = product.variants?.find((item) => item.id === selectedVariant);
    if ((product.variants?.length && !variant) || (product.sizes.length > 0 && !product.variants?.length && !size)) {
      setSizeError(true);
      return;
    }
    if (!product.inStock || (variant && !variant.inStock)) { toast.error("This option is out of stock"); return; }
    const chosen: Product = variant ? { ...product, id: variant.id, price: variant.price ?? product.price, mrp: variant.mrp ?? product.mrp, image: variant.image || product.image, inStock: variant.inStock } : product;
    void addToCart(chosen, variant?.label || size || "");
    openQuickView(null);
    if (goToCart) setCartOpen(true);
  };

  return (
    <Dialog open={!!product} onOpenChange={(open) => !open && openQuickView(null)}>
      <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto border-0 bg-card p-0 sm:rounded-2xl">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-muted md:aspect-auto">
            {product.image && <img src={product.image} alt={product.name} className="h-full w-full object-cover md:absolute md:inset-0" />}
          </div>

          <div className="flex flex-col gap-4 p-5 sm:p-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">
                {[categoryLabel, product.code].filter(Boolean).join(" · ")}
              </p>
              <DialogTitle className="mt-1 font-display text-2xl font-extrabold leading-tight text-foreground">
                {product.name}
              </DialogTitle>
              {product.supplier && <DialogDescription className="mt-1 text-sm text-muted-foreground">Sold by <span className="font-semibold text-foreground">{product.supplier}</span></DialogDescription>}
            </div>

            <PriceBlock product={product} size="lg" />
            {(product.rating > 0 || product.reviews > 0) && <RatingRow product={product} />}

            {(product.sizes.length > 0 || product.variants?.length) && <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-bold text-foreground">Select Size</p>
                {sizeError && (
                  <p className="text-xs font-semibold text-destructive" role="alert">
                    Please select a size
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {(product.variants?.length ? product.variants.map((variant) => variant.label) : product.sizes).map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={Boolean(product.variants?.find((variant) => variant.label === s && !variant.inStock))}
                    onClick={() => {
                      setSize(s);
                      const variant = product.variants?.find((option) => option.label === s);
                      setSelectedVariant(variant?.id || null);
                      setSizeError(false);
                    }}
                    aria-pressed={product.variants?.length ? product.variants.some((variant) => variant.label === s && variant.id === selectedVariant) : size === s}
                    className={cn(
                      "min-w-12 cursor-pointer rounded-full border px-4 py-2 text-sm font-bold transition",
                      size === s
                        ? "border-primary bg-primary text-primary-foreground shadow-brand"
                        : "border-border bg-card text-foreground hover:border-primary",
                      sizeError && size !== s && "border-destructive/50",
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>}

            {(product.fabric || product.details.length > 0) && <div className="rounded-xl bg-muted p-4">
              <p className="mb-2 text-sm font-bold text-foreground">Product Details</p>
              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                {product.fabric && <><dt className="text-muted-foreground">Fabric</dt><dd className="font-medium text-foreground">{product.fabric}</dd></>}
                {product.supplier && <><dt className="text-muted-foreground">Supplier</dt><dd className="font-medium text-foreground">{product.supplier}</dd></>}
              </dl>
              <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm text-muted-foreground">
                {product.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>}

            <div className="mt-auto flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="size-12 shrink-0 rounded-full"
                onClick={() => toggleWishlist(product)}
                aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={cn(saved && "fill-primary text-primary")} />
              </Button>
              <Button variant="brand-outline" size="xl" className="flex-1 px-4" disabled={!product.inStock} onClick={() => handleAdd(false)}>
                <ShoppingCart /> Add to Cart
              </Button>
              <Button variant="brand" size="xl" className="flex-1 px-4" disabled={!product.inStock} onClick={() => handleAdd(true)}>
                Buy Now
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
