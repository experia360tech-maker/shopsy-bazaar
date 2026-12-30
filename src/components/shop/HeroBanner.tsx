import { BadgeCheck, ShoppingBag } from "lucide-react";

import type { Product } from "@/lib/catalog";

export function HeroBanner({ product }: { product: Product | undefined }) {
  return (
    <section className="relative overflow-hidden border-y border-primary/10 bg-[linear-gradient(110deg,#fff8fc_0%,#fceafa_54%,#f7e8fb_100%)]">
      <div className="pointer-events-none absolute -left-24 bottom-[-10rem] size-[28rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute right-[19%] top-[-12rem] size-[32rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-2 px-5 py-9 sm:px-8 sm:py-12 lg:min-h-[340px] lg:grid-cols-[1.03fr_.97fr] lg:gap-6 lg:py-8">
        <div className="z-10 flex flex-col items-start gap-4 sm:gap-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/75 px-3 py-1.5 text-xs font-bold text-primary shadow-sm">
            <BadgeCheck className="size-4" /> SDM cart Marketplace
          </span>
          <h1 className="max-w-[620px] font-display text-[2.65rem] font-extrabold leading-[.98] tracking-[-.045em] text-foreground sm:text-5xl lg:text-[3.2rem]">
            Shop the live
            <span className="block text-primary">marketplace catalog</span>
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base">
            Discover products from across the marketplace, with current prices and availability from
            our catalog.
          </p>
        </div>

        <div className="relative mx-auto mt-5 flex h-[250px] w-full max-w-[560px] items-center justify-center sm:h-[310px] lg:mt-0 lg:h-[360px]">
          <div className="absolute right-[4%] top-[5%] aspect-square w-[74%] rounded-full bg-[linear-gradient(145deg,#e6b9ed,#bd7bd2)] shadow-[inset_0_0_0_1px_#ffffff80]" />
          <div className="absolute bottom-[6%] right-[1%] h-[23%] w-[91%] rounded-[50%] border-t-[10px] border-white/70 bg-[linear-gradient(180deg,#fff_0%,#e9ddec_100%)] shadow-xl" />
          {product?.image ? (
            <img
              src={product.image}
              alt={product.name}
              fetchPriority="high"
              decoding="async"
              className="absolute right-[4%] top-[2%] z-[1] h-[88%] w-[80%] rounded-[2rem] object-contain drop-shadow-[0_20px_18px_#38123a35]"
            />
          ) : (
            <div className="relative z-[1] grid size-44 place-items-center rounded-[2rem] border border-white/80 bg-white/70 text-primary shadow-xl sm:size-56">
              <ShoppingBag className="size-20 stroke-[1.2] sm:size-24" />
            </div>
          )}
          {product && (
            <div className="absolute bottom-[13%] left-[2%] z-10 max-w-[75%] rounded-2xl border border-white/70 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur">
              <p className="line-clamp-1 text-xs font-bold text-foreground sm:text-sm">
                {product.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {product.categoryLabel || "From the live catalog"}
              </p>
            </div>
          )}
          <span className="absolute left-[6%] top-[10%] z-10 grid size-[76px] rotate-[-10deg] place-items-center rounded-[38%] bg-primary text-center text-[11px] font-extrabold leading-tight text-primary-foreground shadow-lg sm:size-[88px] sm:text-xs">
            Live
            <br />
            catalog
          </span>
          <span className="absolute right-[2%] top-[10%] h-14 w-14 rounded-full border-[9px] border-white/40" />
        </div>
      </div>
    </section>
  );
}
