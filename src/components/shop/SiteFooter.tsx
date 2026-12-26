import { API_ORIGIN } from "@/lib/api";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8">
        <Logo />
        <p className="text-sm text-muted-foreground">Marketplace products and account data are provided by the connected API.</p>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        Shopsy Bazaar <span className="mx-1">·</span>
        <a href={API_ORIGIN} target="_blank" rel="noreferrer" className="font-semibold text-primary underline-offset-4 hover:underline">Backend API status</a>
      </div>
    </footer>
  );
}
