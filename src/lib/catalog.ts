/** Marketplace records are loaded from the backend; these are view types only. */
export type CategoryId = string;

export const STOREFRONT_MENU = [
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "women", label: "Women" },
  { id: "men", label: "Men" },
  { id: "kids", label: "Kids" },
  { id: "accessories", label: "Accessories" },
  { id: "sale", label: "Sale" },
] as const;

export interface Category {
  id: string;
  slug: string;
  label: string;
  parentId?: string | null;
}

export interface ProductVariant {
  id: string;
  label: string;
  size?: string | undefined;
  color?: string | undefined;
  price?: number | undefined;
  mrp?: number | undefined;
  inStock: boolean;
  stock?: number | undefined;
  image?: string;
}

export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: CategoryId;
  categoryLabel?: string;
  price: number;
  mrp: number;
  rating: number;
  reviews: number;
  image: string;
  images?: string[];
  stock?: number | undefined;
  fabric: string;
  details: string[];
  sizes: string[];
  supplier: string;
  freeDelivery: boolean;
  inStock: boolean;
  variants?: ProductVariant[];
}
