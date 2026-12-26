import { describe, expect, it } from "vitest";

import type { Product } from "@/lib/catalog";
import {
  cartTotals,
  discountPercent,
  EMPTY_FILTERS,
  filterProducts,
  isValidPhone,
  isValidPincode,
  isValidUpiId,
  sortProducts,
} from "@/lib/shop";

const make = (over: Partial<Product>): Product => ({
  id: "x",
  slug: "test-product",
  code: "SBX",
  name: "Test",
  category: "men",
  price: 100,
  mrp: 200,
  rating: 4,
  reviews: 1,
  image: "",
  fabric: "",
  details: [],
  sizes: ["M"],
  supplier: "",
  freeDelivery: true,
  inStock: true,
  ...over,
});

describe("price range filter", () => {
  const items = [
    make({ id: "a", price: 199 }),
    make({ id: "decimal", price: 199.5 }),
    make({ id: "b", price: 200 }),
    make({ id: "c", price: 499.99 }),
    make({ id: "d", price: 500 }),
  ];
  const ids = (ranges: ("under-199" | "200-499" | "500-plus")[]) =>
    filterProducts(items, { ...EMPTY_FILTERS, priceRanges: ranges }).map((p) => p.id);

  it("Under ₹200 includes decimal prices below ₹200", () => expect(ids(["under-199"])).toEqual(["a", "decimal"]));
  it("₹200–₹499 includes decimal prices below ₹500", () => expect(ids(["200-499"])).toEqual(["b", "c"]));
  it("₹500+ starts at ₹500", () => expect(ids(["500-plus"])).toEqual(["d"]));
});

describe("category and discount filters", () => {
  const items = [
    make({ id: "ethnic", category: "women-ethnic", price: 50, mrp: 100 }),
    make({ id: "western", category: "women-western", price: 80, mrp: 100 }),
  ];

  it("matches the selected API category slug", () => {
    expect(filterProducts(items, { ...EMPTY_FILTERS, categories: ["women-western"] }).map((p) => p.id)).toEqual(["western"]);
  });
  it("applies selected categories as an OR filter", () => {
    expect(filterProducts(items, { ...EMPTY_FILTERS, categories: ["women-ethnic", "women-western"] })).toHaveLength(2);
  });
  it("filters by the API compare-at price discount", () => {
    expect(filterProducts(items, { ...EMPTY_FILTERS, minDiscount: 30 }).map((p) => p.id)).toEqual(["ethnic"]);
  });
});

describe("sorting", () => {
  const items = [make({ id: "b", price: 200, rating: 3, mrp: 400 }), make({ id: "a", price: 100, rating: 4, mrp: 200 })];
  it("sorts API products by ascending and descending price", () => {
    expect(sortProducts(items, "price-asc").map((p) => p.id)).toEqual(["a", "b"]);
    expect(sortProducts(items, "price-desc").map((p) => p.id)).toEqual(["b", "a"]);
  });
  it("sorts API products by rating and discount", () => {
    expect(sortProducts(items, "rating").map((p) => p.id)).toEqual(["a", "b"]);
    expect(sortProducts(items, "discount").map((p) => p.id)).toEqual(["b", "a"]);
  });
});

describe("Under ₹299 store", () => {
  it("only shows products priced ₹299 or less", () => {
    const result = filterProducts([make({ id: "low", price: 299 }), make({ id: "high", price: 300 })], { ...EMPTY_FILTERS, maxPrice: 299 });
    expect(result.map((product) => product.id)).toEqual(["low"]);
  });
});

describe("rating and discount filters", () => {
  it("4.0★ & above excludes 3.9", () => {
    const items = [make({ id: "a", rating: 3.9 }), make({ id: "b", rating: 4.0 })];
    expect(filterProducts(items, { ...EMPTY_FILTERS, minRating: 4 }).map((p) => p.id)).toEqual(["b"]);
  });

  it("discount % is rounded off MRP", () => {
    expect(discountPercent({ price: 549, mrp: 1899 })).toBe(71);
  });
});

describe("search by product code", () => {
  it("finds a product by its exact code", () => {
    const result = filterProducts([make({ id: "target", code: "SB3001" }), make({ id: "other", code: "SB3002" })], { ...EMPTY_FILTERS, query: "sb3001" });
    expect(result.map((product) => product.code)).toEqual(["SB3001"]);
  });
});

describe("cart savings", () => {
  it("savings is MRP total minus selling total, delivery is free", () => {
    const totals = cartTotals([
      { key: "1", product: make({ price: 199, mrp: 799 }), size: "M", qty: 2 },
      { key: "2", product: make({ price: 549, mrp: 1899 }), size: "Free Size", qty: 1 },
    ]);
    expect(totals.mrpTotal).toBe(3497);
    expect(totals.subtotal).toBe(947);
    expect(totals.savings).toBe(2550);
    expect(totals.delivery).toBe(0);
    expect(totals.total).toBe(947);
    expect(totals.itemCount).toBe(3);
  });
});

describe("checkout validation", () => {
  it("accepts 10-digit Indian mobile numbers", () => {
    expect(isValidPhone("9876543210")).toBe(true);
    expect(isValidPhone("1234567890")).toBe(false);
  });
  it("accepts 6-digit pincodes", () => {
    expect(isValidPincode("560001")).toBe(true);
    expect(isValidPincode("56001")).toBe(false);
  });
  it("accepts UPI IDs like name@bank", () => {
    expect(isValidUpiId("priya@okaxis")).toBe(true);
    expect(isValidUpiId("priya")).toBe(false);
  });
});
