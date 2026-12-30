import { n as __exportAll$1 } from "../_runtime.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/api-CzpM0E5x.js
var api_CzpM0E5x_exports = /* @__PURE__ */ __exportAll$1({
	a: () => clearToken,
	c: () => getToken,
	d: () => toStoreProduct,
	f: () => vendorApi,
	i: () => authApi,
	l: () => publicApi,
	n: () => api,
	o: () => customerApi,
	r: () => api_exports,
	s: () => getActivePanel,
	t: () => adminApi,
	u: () => setToken
});
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var api_exports = /* @__PURE__ */ __exportAll({
	API_BASE: () => API_BASE,
	API_ORIGIN: () => API_ORIGIN,
	adminApi: () => adminApi,
	api: () => api,
	authApi: () => authApi,
	clearToken: () => clearToken,
	customerApi: () => customerApi,
	getActivePanel: () => getActivePanel,
	getToken: () => getToken,
	publicApi: () => publicApi,
	setToken: () => setToken,
	toStoreProduct: () => toStoreProduct,
	vendorApi: () => vendorApi
});
/** Browser client for the Shopsy Bazaar marketplace API. */
var API_ORIGIN = ({
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SSR": true,
	"TSS_DEV_SERVER": "false",
	"TSS_DEV_SSR_STYLES_BASEPATH": "/",
	"TSS_DEV_SSR_STYLES_ENABLED": "true",
	"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
	"TSS_INLINE_CSS_ENABLED": "false",
	"TSS_ROUTER_BASEPATH": "",
	"TSS_SERVER_FN_BASE": "/_serverFn/"
}["VITE_API_URL"] || "https://shopsy-bazzar-api.onrender.com").replace(/\/+$/, "");
var API_BASE = "/api/v1";
var tunnelHeaders = new URL(API_ORIGIN).hostname.endsWith(".ngrok-free.dev") ? { "ngrok-skip-browser-warning": "true" } : {};
async function api(path, options = {}) {
	const { method = "GET", body, auth = true, file = false, token = getToken() } = options;
	const headers = {
		Accept: "application/json",
		...tunnelHeaders
	};
	if (auth && token) headers["Authorization"] = `Bearer ${token}`;
	let requestBody;
	if (body instanceof FormData) requestBody = body;
	else if (body !== void 0) {
		headers["Content-Type"] = "application/json";
		requestBody = JSON.stringify(body);
	}
	let response;
	try {
		const init = {
			method,
			headers
		};
		if (requestBody !== void 0) init.body = requestBody;
		response = await fetch(`${API_BASE}${path.startsWith("/") ? path : `/${path}`}`, init);
	} catch {
		throw Object.assign(/* @__PURE__ */ new Error("Could not reach the marketplace API. Check the connection and try again."), { status: 0 });
	}
	if (response.ok && file) return await response.blob();
	const payload = response.status === 204 ? null : await response.json().catch(() => null);
	if (!response.ok) {
		if (response.status === 401 && auth) clearToken();
		const retryAfter = Number(response.headers.get("Retry-After")) || void 0;
		const defaultMessage = response.status === 404 ? "This record is no longer available. Refresh the list and try again." : response.status === 429 ? "The API is receiving too many requests. Please wait and try again." : response.status >= 500 ? "The marketplace service is temporarily unavailable. Please try again shortly." : response.statusText || "Request failed";
		const message = response.status === 429 && retryAfter ? `${payload?.message || defaultMessage} Try again in ${retryAfter} seconds.` : payload?.message || defaultMessage;
		throw Object.assign(new Error(message), {
			status: response.status,
			fields: payload?.errors || {},
			retryAfter
		});
	}
	return payload;
}
var enc = (value) => encodeURIComponent(String(value));
var query = (values) => {
	const params = new URLSearchParams();
	Object.entries(values).forEach(([key, value]) => {
		if (value !== void 0 && value !== null && value !== "") params.set(key, String(value));
	});
	const result = params.toString();
	return result ? `?${result}` : "";
};
var get = (path, params) => api(path + query(params || {}));
var post = (path, body) => api(path, {
	method: "POST",
	body
});
var postPublic = (path, body) => api(path, {
	method: "POST",
	body,
	auth: false
});
var put = (path, body) => api(path, {
	method: "PUT",
	body
});
var patch = (path, body) => api(path, {
	method: "PATCH",
	body
});
var del = (path) => api(path, { method: "DELETE" });
var authApi = {
	login: (email, password, panel = "website") => postPublic("/auth/login", {
		email,
		password,
		panel
	}),
	me: () => get("/auth/me"),
	logout: () => post("/auth/logout"),
	register: (data) => postPublic("/auth/register", data),
	registerVendor: (data) => postPublic("/auth/vendor/register", data),
	forgotPassword: (email) => postPublic("/auth/forgot-password", { email }),
	resetPassword: (data) => postPublic("/auth/reset-password", data),
	resendVerification: () => post("/auth/email/resend"),
	verifyEmail: (id, hash) => api(`/auth/email/verify/${enc(id)}/${enc(hash)}`, { auth: false })
};
var publicApi = {
	health: () => get("/health"),
	categories: () => get("/categories"),
	category: (slug) => get(`/categories/${enc(slug)}`),
	products: (params = {}) => get("/products", params),
	product: (slug) => get(`/products/${enc(slug)}`),
	productReviews: (slug, params = {}) => get(`/products/${enc(slug)}/reviews`, params),
	latestArrivals: (params = {}) => get("/latest-arrivals", params),
	related: (slug, limit = 8) => get(`/products/${enc(slug)}/recommendations`, { limit }),
	image: (uuid) => api(`/images/${enc(uuid)}`, {
		auth: false,
		file: true
	})
};
var customerApi = {
	cart: () => get("/cart"),
	clearCart: () => del("/cart"),
	addCartItem: (product_id, quantity = 1) => post("/cart/items", {
		product_id,
		quantity
	}),
	updateCartItem: (id, quantity) => put(`/cart/items/${enc(id)}`, { quantity }),
	removeCartItem: (id) => del(`/cart/items/${enc(id)}`),
	mergeCart: (items) => post("/cart/merge", { items }),
	addresses: () => get("/addresses"),
	address: (id) => get(`/addresses/${enc(id)}`),
	createAddress: (data) => post("/addresses", data),
	updateAddress: (id, data) => put(`/addresses/${enc(id)}`, data),
	patchAddress: (id, data) => patch(`/addresses/${enc(id)}`, data),
	deleteAddress: (id) => del(`/addresses/${enc(id)}`),
	setDefaultAddress: (id) => patch(`/addresses/${enc(id)}/default`),
	checkout: (params = {}) => get("/checkout", params),
	placeOrder: (data) => post("/orders", data),
	orders: (params = {}) => get("/orders", params),
	order: (id) => get(`/orders/${enc(id)}`),
	cancelOrder: (id, reason) => post(`/orders/${enc(id)}/cancel`, { reason }),
	invoice: (id) => api(`/orders/${enc(id)}/invoice`, { file: true }),
	wishlist: () => get("/wishlist"),
	wishlistIds: () => get("/wishlist/ids"),
	addWishlist: (product_id) => post("/wishlist", { product_id }),
	removeWishlist: (id) => del(`/wishlist/${enc(id)}`),
	moveWishlistToCart: (id) => post(`/wishlist/${enc(id)}/move-to-cart`),
	profile: (data) => put("/profile", data),
	changePassword: (data) => put("/profile/password", data),
	returns: () => get("/returns"),
	requestReturn: (order_item_id, reason) => post("/returns", {
		order_item_id,
		reason
	}),
	reviews: () => get("/reviews/mine"),
	eligibleReviews: () => get("/reviews/eligible"),
	submitReview: (data) => post("/reviews", data),
	updateReview: (id, data) => put(`/reviews/${enc(id)}`, data),
	deleteReview: (id) => del(`/reviews/${enc(id)}`),
	recentlyViewed: (limit = 20) => get("/recently-viewed", { limit }),
	recordViewed: (product_id) => post("/recently-viewed", { product_id }),
	removeViewed: (id) => del(`/recently-viewed/${enc(id)}`),
	clearViewed: () => del("/recently-viewed"),
	recommendations: (limit = 8) => get("/recommendations", { limit })
};
var vendorApi = {
	dashboard: (params = {}) => get("/vendor/dashboard", params),
	orders: (params = {}) => get("/vendor/orders", params),
	orderCounts: () => get("/vendor/orders/counts"),
	order: (id) => get(`/vendor/orders/${enc(id)}`),
	updateOrder: (id, data) => patch(`/vendor/orders/${enc(id)}/status`, data),
	products: (params = {}) => get("/vendor/products", params),
	product: (id) => get(`/vendor/products/${enc(id)}`),
	createProduct: (data) => post("/vendor/products", data),
	updateProduct: (id, data) => put(`/vendor/products/${enc(id)}`, data),
	patchProduct: (id, data) => patch(`/vendor/products/${enc(id)}`, data),
	deleteProduct: (id) => del(`/vendor/products/${enc(id)}`),
	uploadImages: (id, files) => {
		const form = new FormData();
		files.forEach((file) => form.append("images[]", file));
		return api(`/vendor/products/${enc(id)}/images`, {
			method: "POST",
			body: form
		});
	},
	deleteImage: (product, image) => del(`/vendor/products/${enc(product)}/images/${enc(image)}`),
	setPrimaryImage: (product, image) => patch(`/vendor/products/${enc(product)}/images/${enc(image)}/primary`),
	reviews: (params = {}) => get("/vendor/reviews", params),
	replyReview: (id, reply) => put(`/vendor/reviews/${enc(id)}/reply`, { reply }),
	removeReply: (id) => del(`/vendor/reviews/${enc(id)}/reply`)
};
var adminApi = {
	dashboard: (params = {}) => get("/admin/dashboard", params),
	categories: (params = {}) => get("/admin/categories", params),
	category: (id) => get(`/admin/categories/${enc(id)}`),
	createCategory: (data) => post("/admin/categories", data),
	updateCategory: (id, data) => put(`/admin/categories/${enc(id)}`, data),
	patchCategory: (id, data) => patch(`/admin/categories/${enc(id)}`, data),
	deleteCategory: (id) => del(`/admin/categories/${enc(id)}`),
	coupons: (params = {}) => get("/admin/coupons", params),
	coupon: (id) => get(`/admin/coupons/${enc(id)}`),
	createCoupon: (data) => post("/admin/coupons", data),
	updateCoupon: (id, data) => put(`/admin/coupons/${enc(id)}`, data),
	patchCoupon: (id, data) => patch(`/admin/coupons/${enc(id)}`, data),
	deleteCoupon: (id) => del(`/admin/coupons/${enc(id)}`),
	customers: (params = {}) => get("/admin/customers", params),
	customer: (id) => get(`/admin/customers/${enc(id)}`),
	updateCustomer: (id, data) => put(`/admin/customers/${enc(id)}`, data),
	patchCustomer: (id, data) => patch(`/admin/customers/${enc(id)}`, data),
	customerStatus: (id, is_active) => patch(`/admin/customers/${enc(id)}/status`, { is_active }),
	deleteCustomer: (id) => del(`/admin/customers/${enc(id)}`),
	orders: (params = {}) => get("/admin/orders", params),
	order: (id) => get(`/admin/orders/${enc(id)}`),
	updateOrder: (id, data) => put(`/admin/orders/${enc(id)}`, data),
	patchOrder: (id, data) => patch(`/admin/orders/${enc(id)}`, data),
	deleteOrder: (id) => del(`/admin/orders/${enc(id)}`),
	invoice: (id) => api(`/admin/orders/${enc(id)}/invoice`, { file: true }),
	setPayment: (id, payment_status) => patch(`/admin/orders/${enc(id)}/payment`, { payment_status }),
	updateVendorOrder: (order, part, data) => patch(`/admin/orders/${enc(order)}/vendor-orders/${enc(part)}/status`, data),
	products: (params = {}) => get("/admin/products", params),
	product: (id) => get(`/admin/products/${enc(id)}`),
	updateProduct: (id, data) => put(`/admin/products/${enc(id)}`, data),
	patchProduct: (id, data) => patch(`/admin/products/${enc(id)}`, data),
	deleteProduct: (id) => del(`/admin/products/${enc(id)}`),
	approveProduct: (id) => patch(`/admin/products/${enc(id)}/approve`),
	rejectProduct: (id, reason) => patch(`/admin/products/${enc(id)}/reject`, { reason }),
	report: (name, params = {}) => get(`/admin/reports/${enc(name)}`, params),
	reportCsv: (name, params = {}) => api(`/admin/reports/${enc(name)}${query({
		...params,
		format: "csv"
	})}`, { file: true }),
	returns: (params = {}) => get("/admin/returns", params),
	updateReturn: (id, data) => patch(`/admin/returns/${enc(id)}`, data),
	reviews: (params = {}) => get("/admin/reviews", params),
	deleteReview: (id) => del(`/admin/reviews/${enc(id)}`),
	reviewStatus: (id, status) => patch(`/admin/reviews/${enc(id)}/status`, { status }),
	vendors: (params = {}) => get("/admin/vendors", params),
	vendor: (id) => get(`/admin/vendors/${enc(id)}`),
	updateVendor: (id, data) => put(`/admin/vendors/${enc(id)}`, data),
	patchVendor: (id, data) => patch(`/admin/vendors/${enc(id)}`, data),
	deleteVendor: (id) => del(`/admin/vendors/${enc(id)}`),
	approveVendor: (id) => patch(`/admin/vendors/${enc(id)}/approve`),
	rejectVendor: (id, reason) => patch(`/admin/vendors/${enc(id)}/reject`, { reason }),
	latestArrivalSettings: () => get("/admin/settings/latest-arrivals"),
	updateLatestArrivalSettings: (duration_days) => put("/admin/settings/latest-arrivals", { duration_days })
};
var ACTIVE_PANEL_KEY = "shopsy-api-active-panel";
var tokenKey = (panel) => `shopsy-api-token-${panel}`;
var getToken = (panel) => {
	if (typeof window === "undefined") return null;
	const active = panel || window.sessionStorage.getItem(ACTIVE_PANEL_KEY) || "website";
	return window.sessionStorage.getItem(tokenKey(active));
};
var setToken = (token, panel = "website") => {
	if (typeof window !== "undefined") {
		window.sessionStorage.setItem(tokenKey(panel), token);
		window.sessionStorage.setItem(ACTIVE_PANEL_KEY, panel);
		window.dispatchEvent(new Event("shopsy-session-change"));
	}
};
var getActivePanel = () => {
	if (typeof window === "undefined") return "website";
	return window.sessionStorage.getItem(ACTIVE_PANEL_KEY) || "website";
};
var clearToken = (panel) => {
	if (typeof window !== "undefined") {
		if (panel) window.sessionStorage.removeItem(tokenKey(panel));
		else {
			const active = window.sessionStorage.getItem(ACTIVE_PANEL_KEY) || "website";
			window.sessionStorage.removeItem(tokenKey(active));
		}
		window.dispatchEvent(new Event("shopsy-session-change"));
	}
};
/** Converts the backend's catalog resource into the presentational card model. */
function toStoreProduct(raw, categoryNames = {}) {
	const price = Number(raw.price ?? 0);
	const productVariants = (Array.isArray(raw.variants) ? raw.variants : []).flatMap((variant) => {
		if (variant.id == null) return [];
		const size = variant.variant_size ? String(variant.variant_size) : void 0;
		const color = variant.variant_color ? String(variant.variant_color) : void 0;
		const label = [size, color].filter(Boolean).join(" / ");
		const stock = Number(variant.stock ?? 0);
		return [{
			id: String(variant.id),
			label,
			size,
			color,
			price: variant.price == null ? void 0 : Number(variant.price),
			mrp: variant.compare_at_price == null ? variant.price == null ? void 0 : Number(variant.price) : Number(variant.compare_at_price),
			inStock: typeof variant.in_stock === "boolean" ? variant.in_stock : stock > 0,
			stock: variant.stock == null || !Number.isFinite(stock) ? void 0 : stock,
			image: String(variant.image || variant.primary_image?.url || "")
		}];
	});
	const stock = Number(raw.stock ?? 0);
	const images = [
		raw.primary_image?.url,
		...Array.isArray(raw.images) ? raw.images.map((image) => typeof image === "string" ? image : image?.url || image?.image_url || image?.path) : [],
		raw.image_url,
		raw.image
	].filter((image) => typeof image === "string" && image.length > 0);
	return {
		id: String(raw.id),
		slug: String(raw.slug || ""),
		code: String(raw.sku || raw.id),
		name: String(raw.name || ""),
		category: String(raw.category?.slug || raw.category_slug || ""),
		categoryLabel: String(raw.category?.name || raw.category_name || ""),
		price,
		mrp: Number(raw.compare_at_price ?? raw.price ?? 0),
		rating: Number(raw.rating_avg ?? raw.rating_average ?? raw.rating ?? 0),
		reviews: Number(raw.rating_count ?? raw.reviews_count ?? 0),
		image: String(raw.image || raw.image_url || raw.primary_image?.url || images[0] || ""),
		images: [...new Set(images)],
		stock: raw.stock == null || !Number.isFinite(stock) ? void 0 : stock,
		fabric: String(raw.material || raw.brand || categoryNames[String(raw.category_id)] || ""),
		details: String(raw.description || "").split("\n").filter(Boolean),
		sizes: raw.variant_size ? [String(raw.variant_size)] : [],
		supplier: String(raw.vendor?.business_name || raw.vendor_name || ""),
		freeDelivery: raw.free_delivery === true,
		inStock: typeof raw.in_stock === "boolean" ? raw.in_stock : stock > 0,
		variants: productVariants.length ? productVariants : void 0
	};
}
//#endregion
export { clearToken as a, getToken as c, toStoreProduct as d, vendorApi as f, authApi as i, publicApi as l, api as n, customerApi as o, api_CzpM0E5x_exports as r, getActivePanel as s, adminApi as t, setToken as u };
