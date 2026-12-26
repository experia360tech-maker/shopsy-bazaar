import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/catalog";

export function HeroBanner({ onShopNow, product }: { onShopNow: () => void; product: Product | undefined }) {
  return <section className="mx-auto max-w-7xl px-4 pt-5">
    <div className="relative grid overflow-hidden rounded-3xl bg-hero text-primary-foreground lg:grid-cols-[1.15fr_1fr]">
      <div className="flex flex-col justify-center gap-5 px-6 py-10 sm:px-10 lg:py-14">
        <p className="text-xs font-bold uppercase tracking-wider text-marigold">Shopsy Bazaar</p>
        <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">Shop the live marketplace catalog</h1>
        <p className="max-w-md text-base text-primary-foreground/80">Product names, prices, and availability are loaded from the marketplace API.</p>
        <Button variant="hero-light" size="xl" className="w-fit" onClick={onShopNow}>Browse products</Button>
      </div>
      <div className="relative min-h-[280px] bg-muted/20">
        {product?.image && <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover object-top" />}
        {product && <div className="absolute inset-x-0 bottom-0 bg-foreground/65 p-4 text-primary-foreground"><p className="font-bold">{product.name}</p><p className="text-sm">{product.categoryLabel}</p></div>}
      </div>
    </div>
  </section>;
}
