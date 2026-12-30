import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";

import { customerApi, getActivePanel, getToken, toStoreProduct, type ApiRecord } from "@/lib/api";
import type { Product } from "@/lib/catalog";
import { cartTotals, MAX_QTY_PER_LINE, type CartLine, type CartTotals } from "@/lib/shop";

interface StoredLine extends CartLine {
  remoteId: number;
}

interface ShopContextValue {
  lines: StoredLine[];
  totals: CartTotals;
  wishlist: Product[];
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (product: Product) => Promise<void>;
  addToCart: (product: Product, size: string, qty?: number) => Promise<boolean>;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => Promise<void>;
  reloadCart: () => Promise<void>;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  checkoutOnOpen: boolean;
  setCheckoutOnOpen: (requested: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  quickView: Product | null;
  openQuickView: (product: Product | null) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function rowsFrom(response: ApiRecord | null | undefined): ApiRecord[] {
  const data = response?.data?.data ?? response?.data ?? response;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [lines, setLines] = useState<StoredLine[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOnOpen, setCheckoutOnOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);

  const reloadCart = useCallback(async () => {
    if (!getToken() || getActivePanel() !== "website") {
      setLines([]);
      return;
    }
    const response = (await customerApi.cart()) as ApiRecord;
    const items = rowsFrom(response);
    setLines(
      items.flatMap((item) => {
        const rawProduct = (item.product || item.product_data || item) as ApiRecord;
        if (item.id == null || (item.product_id == null && rawProduct.id == null)) return [];
        const product = toStoreProduct({ ...rawProduct, id: rawProduct.id ?? item.product_id });
        return [
          {
            remoteId: Number(item.id),
            key: String(item.id),
            product,
            size: String(item.variant_label || item.variant_size || item.variant?.label || ""),
            qty: Number(item.quantity || 0),
          },
        ];
      }),
    );
  }, []);

  const reloadWishlist = useCallback(async () => {
    if (!getToken() || getActivePanel() !== "website") {
      setWishlist([]);
      return;
    }
    const response = (await customerApi.wishlist()) as ApiRecord;
    setWishlist(
      rowsFrom(response).map((item) => toStoreProduct((item.product || item) as ApiRecord)),
    );
  }, []);

  const reloadAccountData = useCallback(() => {
    void reloadCart().catch((error) =>
      toast.error(error instanceof Error ? error.message : "Cart unavailable"),
    );
    void reloadWishlist().catch((error) =>
      toast.error(error instanceof Error ? error.message : "Wishlist unavailable"),
    );
  }, [reloadCart, reloadWishlist]);

  useEffect(() => {
    reloadAccountData();
    window.addEventListener("shopsy-session-change", reloadAccountData);
    return () => window.removeEventListener("shopsy-session-change", reloadAccountData);
  }, [reloadAccountData]);

  const totals = useMemo(() => cartTotals(lines), [lines]);
  const wishlistIds = useMemo(() => new Set(wishlist.map((product) => product.id)), [wishlist]);
  const isWishlisted = useCallback((id: string) => wishlistIds.has(id), [wishlistIds]);

  const toggleWishlist = useCallback(
    async (product: Product) => {
      if (!getToken() || getActivePanel() !== "website") {
        await navigate({ to: "/login" });
        return;
      }
      try {
        if (isWishlisted(product.id)) {
          await customerApi.removeWishlist(Number(product.id));
          setWishlist((current) => current.filter((item) => item.id !== product.id));
          toast("Removed from wishlist");
        } else {
          await customerApi.addWishlist(Number(product.id));
          setWishlist((current) => [...current, product]);
          toast.success("Saved to wishlist", { description: product.name });
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Wishlist update failed");
      }
    },
    [isWishlisted, navigate],
  );

  const addToCart = useCallback(
    async (product: Product, size: string, qty = 1) => {
      if (!getToken() || getActivePanel() !== "website") {
        await navigate({ to: "/login" });
        return false;
      }
      try {
        await customerApi.addCartItem(Number(product.id), Math.min(MAX_QTY_PER_LINE, qty));
        try {
          await reloadCart();
        } catch {
          toast.error("The item was added, but your cart could not refresh. Please reopen it.");
        }
        toast.success("Added to cart", {
          description: size ? `${product.name} · ${size}` : product.name,
        });
        return true;
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Could not add item");
        return false;
      }
    },
    [navigate, reloadCart],
  );

  const setQty = useCallback(
    (key: string, qty: number) => {
      const line = lines.find((item) => item.key === key);
      if (!line) return;
      const update =
        qty <= 0
          ? customerApi.removeCartItem(line.remoteId)
          : customerApi.updateCartItem(line.remoteId, Math.min(MAX_QTY_PER_LINE, qty));
      void update
        .then(reloadCart)
        .catch((error) =>
          toast.error(error instanceof Error ? error.message : "Could not update cart"),
        );
    },
    [lines, reloadCart],
  );

  const removeLine = useCallback(
    (key: string) => {
      const line = lines.find((item) => item.key === key);
      if (line)
        void customerApi
          .removeCartItem(line.remoteId)
          .then(reloadCart)
          .catch((error) =>
            toast.error(error instanceof Error ? error.message : "Could not remove item"),
          );
    },
    [lines, reloadCart],
  );

  const clearCart = useCallback(async () => {
    await customerApi.clearCart();
    setLines([]);
  }, []);

  const value = useMemo<ShopContextValue>(
    () => ({
      lines,
      totals,
      wishlist,
      isWishlisted,
      toggleWishlist,
      addToCart,
      setQty,
      removeLine,
      clearCart,
      reloadCart,
      cartOpen,
      setCartOpen,
      checkoutOnOpen,
      setCheckoutOnOpen,
      wishlistOpen,
      setWishlistOpen,
      quickView,
      openQuickView: setQuickView,
    }),
    [
      lines,
      totals,
      wishlist,
      isWishlisted,
      toggleWishlist,
      addToCart,
      setQty,
      removeLine,
      clearCart,
      reloadCart,
      cartOpen,
      checkoutOnOpen,
      wishlistOpen,
      quickView,
    ],
  );
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
  return ctx;
}

export function defaultSize(product: Product): string {
  return product.sizes.includes("M") ? "M" : (product.sizes[0] ?? "");
}
