import { Link } from "@tanstack/react-router";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="mt-4 bg-[#21132c] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-12 lg:py-10">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/70">
            A marketplace for exploring products from connected sellers. Catalog and account details
            are served by the marketplace API.
          </p>
          <address className="mt-4 max-w-sm text-xs not-italic leading-relaxed text-white/70">
            <span className="font-bold text-white/90">Registered office</span><br />
            F 31 Upper, Fantasia Multiplex Intertainment Complex, Sec 30A, Plot no 47, Vashi,
            Navi Mumbai, Thane - 400703
          </address>
        </div>
        <div>
          <h2 className="mb-3 text-xs font-extrabold uppercase tracking-wide text-white/90">
            Shop
          </h2>
          <ul className="space-y-2 text-xs text-white/70">
            <li>
              <a href="#products" className="hover:text-white">
                All products
              </a>
            </li>
            <li>
              <a href="#products" className="hover:text-white">
                Browse categories
              </a>
            </li>
            <li>
              <Link to="/login" className="hover:text-white">
                Customer sign in
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-[10px] text-white/60 sm:px-6 sm:text-xs">
          <span>© {new Date().getFullYear()} SDM cart</span>
          <span>Product and account information is provided by the connected marketplace API.</span>
          <nav aria-label="Store policies" className="flex flex-wrap gap-4">
            <Link to="/shipping-policy" className="hover:text-white">Shipping Policy</Link>
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/returns-and-refunds" className="hover:text-white">Returns &amp; Refunds</Link>
            <Link to="/terms-and-conditions" className="hover:text-white">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
