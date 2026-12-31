/** Browser client for the Shopsy Bazaar marketplace API. */
export const API_ORIGIN = (
  import.meta.env["VITE_API_URL"] || "https://shopsy-bazzar-api.onrender.com"
).replace(/\/+$/, "");
// Keep browser requests same-origin: Vite proxies this path in development and Vercel
// rewrites it to the Render API in production, avoiding cross-origin CORS failures.
export const API_BASE = "/api/v1";

export type ApiError = Error & {
  status?: number;
  fields?: Record<string, string[]>;
  retryAfter?: number;
};
// Remote resources vary across controller responses; screens normalize the documented envelopes.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ApiRecord = any;
export type RequestOptions = {
  method?: string;
  body?: unknown;
  auth?: boolean;
  file?: boolean;
  token?: string | null;
  signal?: AbortSignal;
};

type ApiCacheEntry = { value: unknown; expiresAt: number };
const API_CACHE_MAX_ENTRIES = 128;
const apiResponseCache = new Map<string, ApiCacheEntry>();
const pendingApiReads = new Map<string, Promise<unknown>>();
let apiCacheEpoch = 0;

function publicReadTtl(path: string) {
  const pathname = path.split("?", 1)[0] || path;
  if (pathname === "/categories" || /^\/categories\/[^/]+$/.test(pathname)) return 30 * 60_000;
  if (
    pathname === "/products" ||
    /^\/products\/[^/]+$/.test(pathname) ||
    /^\/products\/[^/]+\/(?:reviews|recommendations)$/.test(pathname) ||
    pathname === "/latest-arrivals"
  )
    return 5 * 60_000;
  if (pathname === "/health") return 30_000;
  return 0;
}

export function clearApiCache() {
  apiCacheEpoch += 1;
  apiResponseCache.clear();
  pendingApiReads.clear();
}

function cacheApiResponse(key: string, value: unknown, ttl: number, epoch: number) {
  if (epoch !== apiCacheEpoch) return;
  if (apiResponseCache.size >= API_CACHE_MAX_ENTRIES) {
    const oldest = apiResponseCache.keys().next().value;
    if (oldest !== undefined) apiResponseCache.delete(oldest);
  }
  apiResponseCache.set(key, { value, expiresAt: Date.now() + ttl });
}

const tunnelHeaders = new URL(API_ORIGIN).hostname.endsWith(".ngrok-free.dev")
  ? { "ngrok-skip-browser-warning": "true" }
  : {};

async function requestApi<T = ApiRecord>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = true, file = false, token = getToken() } = options;
  const headers: Record<string, string> = { Accept: "application/json", ...tunnelHeaders };
  if (auth && token) headers["Authorization"] = `Bearer ${token}`;
  let requestBody: BodyInit | undefined;
  if (body instanceof FormData) requestBody = body;
  else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    requestBody = JSON.stringify(body);
  }
  let response: Response;
  try {
    const init: RequestInit = { method, headers };
    if (options.signal) init.signal = options.signal;
    if (requestBody !== undefined) init.body = requestBody;
    response = await fetch(`${API_BASE}${path.startsWith("/") ? path : `/${path}`}`, init);
  } catch {
    throw Object.assign(
      new Error("Could not reach the marketplace API. Check the connection and try again."),
      { status: 0 },
    );
  }
  if (response.ok && file) return (await response.blob()) as T;
  if (response.ok && method.toUpperCase() !== "GET") clearApiCache();
  const payload = response.status === 204 ? null : await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401 && auth) clearToken();
    const retryAfter = Number(response.headers.get("Retry-After")) || undefined;
    const defaultMessage =
      response.status === 404
        ? "This record is no longer available. Refresh the list and try again."
        : response.status === 429
          ? "The API is receiving too many requests. Please wait and try again."
          : response.status >= 500
            ? "The marketplace service is temporarily unavailable. Please try again shortly."
            : response.statusText || "Request failed";
    const message =
      response.status === 429 && retryAfter
        ? `${payload?.message || defaultMessage} Try again in ${retryAfter} seconds.`
        : payload?.message || defaultMessage;
    throw Object.assign(new Error(message), {
      status: response.status,
      fields: payload?.errors || {},
      retryAfter,
    }) as ApiError;
  }
  return payload as T;
}

export async function api<T = ApiRecord>(path: string, options: RequestOptions = {}): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const ttl = method === "GET" && !options.file ? publicReadTtl(path) : 0;
  if (!ttl) return requestApi<T>(path, options);

  const token = options.auth === false ? null : (options.token ?? getToken());
  const scope = token ? `${getActivePanel()}:authenticated` : "public";
  const [pathname, search = ""] = path.split("?", 2);
  const params = new URLSearchParams(search);
  params.sort();
  const key = `${scope}:${pathname}${params.size ? `?${params.toString()}` : ""}`;
  const cached = apiResponseCache.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.value as T;
  if (cached) apiResponseCache.delete(key);

  const existing = options.signal ? undefined : pendingApiReads.get(key);
  if (existing) return existing as Promise<T>;

  const epoch = apiCacheEpoch;
  const request = requestApi<T>(path, options)
    .then((value) => {
      cacheApiResponse(key, value, ttl, epoch);
      return value;
    })
    .finally(() => {
      if (pendingApiReads.get(key) === request) pendingApiReads.delete(key);
    });
  if (!options.signal) pendingApiReads.set(key, request);
  return request;
}

const enc = (value: string | number) => encodeURIComponent(String(value));
const query = (values: Record<string, unknown>) => {
  const params = new URLSearchParams();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") params.set(key, String(value));
  });
  const result = params.toString();
  return result ? `?${result}` : "";
};

const get = <T = ApiRecord>(path: string, params?: Record<string, unknown>, signal?: AbortSignal) =>
  api<T>(path + query(params || {}), signal ? { signal } : {});
const post = <T = ApiRecord>(path: string, body?: unknown) =>
  api<T>(path, { method: "POST", body });
const postPublic = <T = ApiRecord>(path: string, body?: unknown) =>
  api<T>(path, { method: "POST", body, auth: false });
const put = <T = ApiRecord>(path: string, body?: unknown) => api<T>(path, { method: "PUT", body });
const patch = <T = ApiRecord>(path: string, body?: unknown) =>
  api<T>(path, { method: "PATCH", body });
const del = <T = ApiRecord>(path: string) => api<T>(path, { method: "DELETE" });

export const authApi = {
  login: (email: string, password: string, panel: "website" | "vendor" | "admin" = "website") =>
    postPublic<{ token: string; user: ApiRecord }>("/auth/login", { email, password, panel }),
  me: () => get<ApiRecord>("/auth/me"),
  logout: () => post("/auth/logout"),
  register: (data: ApiRecord) => postPublic("/auth/register", data),
  registerVendor: (data: ApiRecord) => postPublic("/auth/vendor/register", data),
  forgotPassword: (email: string) => postPublic("/auth/forgot-password", { email }),
  resetPassword: (data: ApiRecord) => postPublic("/auth/reset-password", data),
  resendVerification: () => post("/auth/email/resend"),
  verifyEmail: (id: string, hash: string) =>
    api(`/auth/email/verify/${enc(id)}/${enc(hash)}`, { auth: false }),
};
export const publicApi = {
  health: () => get("/health"),
  categories: () => get("/categories"),
  category: (slug: string) => get(`/categories/${enc(slug)}`),
  products: (params: ApiRecord = {}, signal?: AbortSignal) => get("/products", params, signal),
  product: (slug: string) => get(`/products/${enc(slug)}`),
  productReviews: (slug: string, params: ApiRecord = {}) =>
    get(`/products/${enc(slug)}/reviews`, params),
  latestArrivals: (params: ApiRecord = {}, signal?: AbortSignal) =>
    get("/latest-arrivals", params, signal),
  related: (slug: string, limit = 8) => get(`/products/${enc(slug)}/recommendations`, { limit }),
  image: (uuid: string) => api<Blob>(`/images/${enc(uuid)}`, { auth: false, file: true }),
};
export const customerApi = {
  cart: () => get("/cart"),
  clearCart: () => del("/cart"),
  addCartItem: (product_id: number, quantity = 1) => post("/cart/items", { product_id, quantity }),
  updateCartItem: (id: number, quantity: number) => put(`/cart/items/${enc(id)}`, { quantity }),
  removeCartItem: (id: number) => del(`/cart/items/${enc(id)}`),
  mergeCart: (items: ApiRecord[]) => post("/cart/merge", { items }),
  addresses: () => get("/addresses"),
  address: (id: number) => get(`/addresses/${enc(id)}`),
  createAddress: (data: ApiRecord) => post("/addresses", data),
  updateAddress: (id: number, data: ApiRecord) => put(`/addresses/${enc(id)}`, data),
  patchAddress: (id: number, data: ApiRecord) => patch(`/addresses/${enc(id)}`, data),
  deleteAddress: (id: number) => del(`/addresses/${enc(id)}`),
  setDefaultAddress: (id: number) => patch(`/addresses/${enc(id)}/default`),
  checkout: (params: ApiRecord = {}) => get("/checkout", params),
  placeOrder: (data: ApiRecord) => post("/orders", data),
  orders: (params: ApiRecord = {}) => get("/orders", params),
  order: (id: number) => get(`/orders/${enc(id)}`),
  cancelOrder: (id: number, reason: string) => post(`/orders/${enc(id)}/cancel`, { reason }),
  invoice: (id: number) => api<Blob>(`/orders/${enc(id)}/invoice`, { file: true }),
  wishlist: () => get("/wishlist"),
  wishlistIds: () => get("/wishlist/ids"),
  addWishlist: (product_id: number) => post("/wishlist", { product_id }),
  removeWishlist: (id: number) => del(`/wishlist/${enc(id)}`),
  moveWishlistToCart: (id: number) => post(`/wishlist/${enc(id)}/move-to-cart`),
  profile: (data: ApiRecord) => put("/profile", data),
  changePassword: (data: ApiRecord) => put("/profile/password", data),
  returns: () => get("/returns"),
  requestReturn: (order_item_id: number, reason: string) =>
    post("/returns", { order_item_id, reason }),
  reviews: () => get("/reviews/mine"),
  eligibleReviews: () => get("/reviews/eligible"),
  submitReview: (data: ApiRecord) => post("/reviews", data),
  updateReview: (id: number, data: ApiRecord) => put(`/reviews/${enc(id)}`, data),
  deleteReview: (id: number) => del(`/reviews/${enc(id)}`),
  recentlyViewed: (limit = 20) => get("/recently-viewed", { limit }),
  recordViewed: (product_id: number) => post("/recently-viewed", { product_id }),
  removeViewed: (id: number) => del(`/recently-viewed/${enc(id)}`),
  clearViewed: () => del("/recently-viewed"),
  recommendations: (limit = 8) => get("/recommendations", { limit }),
};
export const vendorApi = {
  dashboard: (params: ApiRecord = {}) => get("/vendor/dashboard", params),
  orders: (params: ApiRecord = {}) => get("/vendor/orders", params),
  orderCounts: () => get("/vendor/orders/counts"),
  order: (id: number) => get(`/vendor/orders/${enc(id)}`),
  updateOrder: (id: number, data: ApiRecord) => patch(`/vendor/orders/${enc(id)}/status`, data),
  products: (params: ApiRecord = {}) => get("/vendor/products", params),
  product: (id: number) => get(`/vendor/products/${enc(id)}`),
  createProduct: (data: ApiRecord) => post("/vendor/products", data),
  updateProduct: (id: number, data: ApiRecord) => put(`/vendor/products/${enc(id)}`, data),
  patchProduct: (id: number, data: ApiRecord) => patch(`/vendor/products/${enc(id)}`, data),
  deleteProduct: (id: number) => del(`/vendor/products/${enc(id)}`),
  uploadImages: (id: number, files: File[]) => {
    const form = new FormData();
    files.forEach((file) => form.append("images[]", file));
    return api(`/vendor/products/${enc(id)}/images`, { method: "POST", body: form });
  },
  deleteImage: (product: number, image: number) =>
    del(`/vendor/products/${enc(product)}/images/${enc(image)}`),
  setPrimaryImage: (product: number, image: number) =>
    patch(`/vendor/products/${enc(product)}/images/${enc(image)}/primary`),
  reviews: (params: ApiRecord = {}) => get("/vendor/reviews", params),
  replyReview: (id: number, reply: string) => put(`/vendor/reviews/${enc(id)}/reply`, { reply }),
  removeReply: (id: number) => del(`/vendor/reviews/${enc(id)}/reply`),
};
export const adminApi = {
  dashboard: (params: ApiRecord = {}) => get("/admin/dashboard", params),
  categories: (params: ApiRecord = {}) => get("/admin/categories", params),
  category: (id: number) => get(`/admin/categories/${enc(id)}`),
  createCategory: (data: ApiRecord) => post("/admin/categories", data),
  updateCategory: (id: number, data: ApiRecord) => put(`/admin/categories/${enc(id)}`, data),
  patchCategory: (id: number, data: ApiRecord) => patch(`/admin/categories/${enc(id)}`, data),
  deleteCategory: (id: number) => del(`/admin/categories/${enc(id)}`),
  coupons: (params: ApiRecord = {}) => get("/admin/coupons", params),
  coupon: (id: number) => get(`/admin/coupons/${enc(id)}`),
  createCoupon: (data: ApiRecord) => post("/admin/coupons", data),
  updateCoupon: (id: number, data: ApiRecord) => put(`/admin/coupons/${enc(id)}`, data),
  patchCoupon: (id: number, data: ApiRecord) => patch(`/admin/coupons/${enc(id)}`, data),
  deleteCoupon: (id: number) => del(`/admin/coupons/${enc(id)}`),
  customers: (params: ApiRecord = {}) => get("/admin/customers", params),
  customer: (id: number) => get(`/admin/customers/${enc(id)}`),
  updateCustomer: (id: number, data: ApiRecord) => put(`/admin/customers/${enc(id)}`, data),
  patchCustomer: (id: number, data: ApiRecord) => patch(`/admin/customers/${enc(id)}`, data),
  customerStatus: (id: number, is_active: boolean) =>
    patch(`/admin/customers/${enc(id)}/status`, { is_active }),
  deleteCustomer: (id: number) => del(`/admin/customers/${enc(id)}`),
  orders: (params: ApiRecord = {}) => get("/admin/orders", params),
  order: (id: number) => get(`/admin/orders/${enc(id)}`),
  updateOrder: (id: number, data: ApiRecord) => put(`/admin/orders/${enc(id)}`, data),
  patchOrder: (id: number, data: ApiRecord) => patch(`/admin/orders/${enc(id)}`, data),
  deleteOrder: (id: number) => del(`/admin/orders/${enc(id)}`),
  invoice: (id: number) => api<Blob>(`/admin/orders/${enc(id)}/invoice`, { file: true }),
  setPayment: (id: number, payment_status: string) =>
    patch(`/admin/orders/${enc(id)}/payment`, { payment_status }),
  updateVendorOrder: (order: number, part: number, data: ApiRecord) =>
    patch(`/admin/orders/${enc(order)}/vendor-orders/${enc(part)}/status`, data),
  products: (params: ApiRecord = {}) => get("/admin/products", params),
  product: (id: number) => get(`/admin/products/${enc(id)}`),
  updateProduct: (id: number, data: ApiRecord) => put(`/admin/products/${enc(id)}`, data),
  patchProduct: (id: number, data: ApiRecord) => patch(`/admin/products/${enc(id)}`, data),
  deleteProduct: (id: number) => del(`/admin/products/${enc(id)}`),
  approveProduct: (id: number) => patch(`/admin/products/${enc(id)}/approve`),
  rejectProduct: (id: number, reason: string) =>
    patch(`/admin/products/${enc(id)}/reject`, { reason }),
  report: (name: string, params: ApiRecord = {}) => get(`/admin/reports/${enc(name)}`, params),
  reportCsv: (name: string, params: ApiRecord = {}) =>
    api<Blob>(`/admin/reports/${enc(name)}${query({ ...params, format: "csv" })}`, { file: true }),
  returns: (params: ApiRecord = {}) => get("/admin/returns", params),
  updateReturn: (id: number, data: ApiRecord) => patch(`/admin/returns/${enc(id)}`, data),
  reviews: (params: ApiRecord = {}) => get("/admin/reviews", params),
  deleteReview: (id: number) => del(`/admin/reviews/${enc(id)}`),
  reviewStatus: (id: number, status: string) =>
    patch(`/admin/reviews/${enc(id)}/status`, { status }),
  vendors: (params: ApiRecord = {}) => get("/admin/vendors", params),
  vendor: (id: number) => get(`/admin/vendors/${enc(id)}`),
  updateVendor: (id: number, data: ApiRecord) => put(`/admin/vendors/${enc(id)}`, data),
  patchVendor: (id: number, data: ApiRecord) => patch(`/admin/vendors/${enc(id)}`, data),
  deleteVendor: (id: number) => del(`/admin/vendors/${enc(id)}`),
  approveVendor: (id: number) => patch(`/admin/vendors/${enc(id)}/approve`),
  rejectVendor: (id: number, reason: string) =>
    patch(`/admin/vendors/${enc(id)}/reject`, { reason }),
  latestArrivalSettings: () => get("/admin/settings/latest-arrivals"),
  updateLatestArrivalSettings: (duration_days: number) =>
    put("/admin/settings/latest-arrivals", { duration_days }),
};

type Panel = "website" | "vendor" | "admin";
const ACTIVE_PANEL_KEY = "shopsy-api-active-panel";
const tokenKey = (panel: Panel) => `shopsy-api-token-${panel}`;
export const getToken = (panel?: Panel) => {
  if (typeof window === "undefined") return null;
  const active = panel || (window.sessionStorage.getItem(ACTIVE_PANEL_KEY) as Panel) || "website";
  return window.sessionStorage.getItem(tokenKey(active));
};
export const setToken = (token: string, panel: Panel = "website") => {
  if (typeof window !== "undefined") {
    clearApiCache();
    window.sessionStorage.setItem(tokenKey(panel), token);
    window.sessionStorage.setItem(ACTIVE_PANEL_KEY, panel);
    window.dispatchEvent(new Event("shopsy-session-change"));
  }
};
export const getActivePanel = (): Panel => {
  if (typeof window === "undefined") return "website";
  return (window.sessionStorage.getItem(ACTIVE_PANEL_KEY) as Panel) || "website";
};
export const clearToken = (panel?: Panel) => {
  if (typeof window !== "undefined") {
    clearApiCache();
    if (panel) window.sessionStorage.removeItem(tokenKey(panel));
    else {
      const active = (window.sessionStorage.getItem(ACTIVE_PANEL_KEY) as Panel) || "website";
      window.sessionStorage.removeItem(tokenKey(active));
    }
    window.dispatchEvent(new Event("shopsy-session-change"));
  }
};

/** Converts the backend's catalog resource into the presentational card model. */
export function toStoreProduct(
  raw: ApiRecord,
  categoryNames: Record<string, string> = {},
): import("@/lib/catalog").Product {
  const price = Number(raw.price ?? 0);
  const variants = Array.isArray(raw.variants) ? raw.variants : [];
  const productVariants = variants.flatMap((variant: ApiRecord) => {
    if (variant.id == null) return [];
    const size = variant.variant_size ? String(variant.variant_size) : undefined;
    const color = variant.variant_color ? String(variant.variant_color) : undefined;
    const label = [size, color].filter(Boolean).join(" / ");
    const stock = Number(variant.stock ?? 0);
    return [
      {
        id: String(variant.id),
        label,
        size,
        color,
        price: variant.price == null ? undefined : Number(variant.price),
        mrp:
          (variant.compare_at_price ?? variant.original_price ?? variant.mrp) == null
            ? variant.price == null
              ? undefined
              : Number(variant.price)
            : Number(variant.compare_at_price ?? variant.original_price ?? variant.mrp),
        inStock: typeof variant.in_stock === "boolean" ? variant.in_stock : stock > 0,
        stock: variant.stock == null || !Number.isFinite(stock) ? undefined : stock,
        image: String(variant.image || variant.primary_image?.url || ""),
      },
    ];
  });
  const stock = Number(raw.stock ?? 0);
  const images = [
    raw.primary_image?.url,
    ...(Array.isArray(raw.images)
      ? raw.images.map((image: ApiRecord) =>
          typeof image === "string" ? image : image?.url || image?.image_url || image?.path,
        )
      : []),
    raw.image_url,
    raw.image,
  ].filter((image): image is string => typeof image === "string" && image.length > 0);
  return {
    id: String(raw.id),
    slug: String(raw.slug || ""),
    code: String(raw.sku || raw.id),
    name: String(raw.name || ""),
    category: String(
      raw.category?.slug || raw.category_slug || "",
    ) as import("@/lib/catalog").CategoryId,
    categoryLabel: String(raw.category?.name || raw.category_name || ""),
    price,
    mrp: Number(raw.compare_at_price ?? raw.original_price ?? raw.mrp ?? raw.price ?? 0),
    rating: Number(raw.rating_avg ?? raw.rating_average ?? raw.rating ?? 0),
    reviews: Number(raw.rating_count ?? raw.reviews_count ?? 0),
    image: String(raw.image || raw.image_url || raw.primary_image?.url || images[0] || ""),
    images: [...new Set(images)],
    stock: raw.stock == null || !Number.isFinite(stock) ? undefined : stock,
    fabric: String(raw.material || raw.brand || categoryNames[String(raw.category_id)] || ""),
    details: String(raw.description || "")
      .split("\n")
      .filter(Boolean),
    sizes: raw.variant_size ? [String(raw.variant_size)] : [],
    supplier: String(raw.vendor?.business_name || raw.vendor_name || ""),
    freeDelivery: raw.free_delivery === true,
    inStock: typeof raw.in_stock === "boolean" ? raw.in_stock : stock > 0,
    variants: productVariants.length ? productVariants : undefined,
  };
}
