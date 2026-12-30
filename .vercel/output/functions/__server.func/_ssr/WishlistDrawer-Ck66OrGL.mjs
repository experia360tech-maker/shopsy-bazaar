import { i as __toESM } from "../_runtime.mjs";
import { a as clearToken, c as getToken, d as toStoreProduct, i as authApi, o as customerApi, s as getActivePanel } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { n as cn, t as Button } from "./button-zOf3hx4V.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as LogIn, F as Heart, H as ChevronDown, M as LoaderCircle, X as ArrowLeft, b as Plus, d as Star, h as ShoppingBag, i as UserRound, k as LogOut, m as ShoppingCart, n as X, s as Trash2, v as Search, w as Minus } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogOverlay, c as DialogTrigger, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/WishlistDrawer-Ck66OrGL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var PRICE_RANGES = [
	{
		id: "under-199",
		label: "Under ₹200",
		min: 0,
		max: 200
	},
	{
		id: "200-499",
		label: "₹200 – ₹499",
		min: 200,
		max: 500
	},
	{
		id: "500-plus",
		label: "₹500+",
		min: 500,
		max: Number.POSITIVE_INFINITY
	}
];
var DISCOUNT_OPTIONS = [
	10,
	30,
	50,
	70
];
var RATING_OPTIONS = [4, 3.5];
var SORT_OPTIONS = [
	{
		id: "relevance",
		label: "Relevance"
	},
	{
		id: "price-asc",
		label: "Price: Low to High"
	},
	{
		id: "price-desc",
		label: "Price: High to Low"
	},
	{
		id: "rating",
		label: "Customer Rating"
	},
	{
		id: "discount",
		label: "Discount"
	}
];
var EMPTY_FILTERS = {
	categories: [],
	priceRanges: [],
	minRating: null,
	minDiscount: null,
	maxPrice: null,
	query: ""
};
function discountPercent(product) {
	if (product.mrp <= 0 || product.price >= product.mrp) return 0;
	return Math.round((product.mrp - product.price) / product.mrp * 100);
}
function inPriceRange(price, rangeId) {
	const range = PRICE_RANGES.find((r) => r.id === rangeId);
	if (!range) return false;
	return price >= range.min && price < range.max;
}
function matchesQuery(product, query) {
	const q = query.trim().toLowerCase();
	if (!q) return true;
	if (product.code.toLowerCase() === q) return true;
	const haystack = `${product.name} ${product.code} ${product.fabric} ${product.category}`.toLowerCase();
	return q.split(/\s+/).every((word) => haystack.includes(word));
}
function filterProducts(products, filters) {
	return products.filter((p) => {
		if (filters.categories.length && !filters.categories.includes(p.category)) return false;
		if (filters.priceRanges.length && !filters.priceRanges.some((r) => inPriceRange(p.price, r))) return false;
		if (filters.minRating !== null && p.rating < filters.minRating) return false;
		if (filters.minDiscount !== null && discountPercent(p) < filters.minDiscount) return false;
		if (filters.maxPrice !== null && p.price > filters.maxPrice) return false;
		return matchesQuery(p, filters.query);
	});
}
function sortProducts(products, sort) {
	const list = [...products];
	switch (sort) {
		case "price-asc": return list.sort((a, b) => a.price - b.price);
		case "price-desc": return list.sort((a, b) => b.price - a.price);
		case "rating": return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
		case "discount": return list.sort((a, b) => discountPercent(b) - discountPercent(a));
		default: return list;
	}
}
function activeFilterCount(filters) {
	return filters.categories.length + filters.priceRanges.length + (filters.minRating !== null ? 1 : 0) + (filters.minDiscount !== null ? 1 : 0) + (filters.maxPrice !== null ? 1 : 0);
}
function cartTotals(lines) {
	let itemCount = 0;
	let mrpTotal = 0;
	let subtotal = 0;
	for (const line of lines) {
		itemCount += line.qty;
		mrpTotal += line.product.mrp * line.qty;
		subtotal += line.product.price * line.qty;
	}
	const delivery = 0;
	return {
		itemCount,
		mrpTotal,
		subtotal,
		savings: mrpTotal - subtotal,
		delivery,
		total: subtotal + delivery
	};
}
function formatINR(amount) {
	return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}
function formatCount(n) {
	if (n >= 1e3) return `${(n / 1e3).toFixed(n >= 1e4 ? 0 : 1).replace(/\.0$/, "")}k`;
	return String(n);
}
var ShopContext = (0, import_react.createContext)(null);
function rowsFrom(response) {
	const data = response?.data?.data ?? response?.data ?? response;
	if (Array.isArray(data)) return data;
	if (Array.isArray(data?.items)) return data.items;
	if (Array.isArray(data?.data)) return data.data;
	return [];
}
function ShopProvider({ children }) {
	const navigate = useNavigate();
	const [lines, setLines] = (0, import_react.useState)([]);
	const [wishlist, setWishlist] = (0, import_react.useState)([]);
	const [cartOpen, setCartOpen] = (0, import_react.useState)(false);
	const [checkoutOnOpen, setCheckoutOnOpen] = (0, import_react.useState)(false);
	const [wishlistOpen, setWishlistOpen] = (0, import_react.useState)(false);
	const [quickView, setQuickView] = (0, import_react.useState)(null);
	const reloadCart = (0, import_react.useCallback)(async () => {
		if (!getToken() || getActivePanel() !== "website") {
			setLines([]);
			return;
		}
		const items = rowsFrom(await customerApi.cart());
		setLines(items.flatMap((item) => {
			const rawProduct = item.product || item.product_data || item;
			if (item.id == null || item.product_id == null && rawProduct.id == null) return [];
			const product = toStoreProduct({
				...rawProduct,
				id: rawProduct.id ?? item.product_id
			});
			return [{
				remoteId: Number(item.id),
				key: String(item.id),
				product,
				size: String(item.variant_label || item.variant_size || item.variant?.label || ""),
				qty: Number(item.quantity || 0)
			}];
		}));
	}, []);
	const reloadWishlist = (0, import_react.useCallback)(async () => {
		if (!getToken() || getActivePanel() !== "website") {
			setWishlist([]);
			return;
		}
		const response = await customerApi.wishlist();
		setWishlist(rowsFrom(response).map((item) => toStoreProduct(item.product || item)));
	}, []);
	const reloadAccountData = (0, import_react.useCallback)(() => {
		reloadCart().catch((error) => toast.error(error instanceof Error ? error.message : "Cart unavailable"));
		reloadWishlist().catch((error) => toast.error(error instanceof Error ? error.message : "Wishlist unavailable"));
	}, [reloadCart, reloadWishlist]);
	(0, import_react.useEffect)(() => {
		reloadAccountData();
		window.addEventListener("shopsy-session-change", reloadAccountData);
		return () => window.removeEventListener("shopsy-session-change", reloadAccountData);
	}, [reloadAccountData]);
	const totals = (0, import_react.useMemo)(() => cartTotals(lines), [lines]);
	const isWishlisted = (0, import_react.useCallback)((id) => wishlist.some((product) => product.id === id), [wishlist]);
	const value = {
		lines,
		totals,
		wishlist,
		isWishlisted,
		toggleWishlist: (0, import_react.useCallback)(async (product) => {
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
		}, [isWishlisted, navigate]),
		addToCart: (0, import_react.useCallback)(async (product, size, qty = 1) => {
			if (!getToken() || getActivePanel() !== "website") {
				await navigate({ to: "/login" });
				return false;
			}
			try {
				await customerApi.addCartItem(Number(product.id), Math.min(10, qty));
				try {
					await reloadCart();
				} catch {
					toast.error("The item was added, but your cart could not refresh. Please reopen it.");
				}
				toast.success("Added to cart", { description: size ? `${product.name} · ${size}` : product.name });
				return true;
			} catch (error) {
				toast.error(error instanceof Error ? error.message : "Could not add item");
				return false;
			}
		}, [navigate, reloadCart]),
		setQty: (0, import_react.useCallback)((key, qty) => {
			const line = lines.find((item) => item.key === key);
			if (!line) return;
			(qty <= 0 ? customerApi.removeCartItem(line.remoteId) : customerApi.updateCartItem(line.remoteId, Math.min(10, qty))).then(reloadCart).catch((error) => toast.error(error instanceof Error ? error.message : "Could not update cart"));
		}, [lines, reloadCart]),
		removeLine: (0, import_react.useCallback)((key) => {
			const line = lines.find((item) => item.key === key);
			if (line) customerApi.removeCartItem(line.remoteId).then(reloadCart).catch((error) => toast.error(error instanceof Error ? error.message : "Could not remove item"));
		}, [lines, reloadCart]),
		clearCart: (0, import_react.useCallback)(async () => {
			await customerApi.clearCart();
			setLines([]);
		}, []),
		reloadCart,
		cartOpen,
		setCartOpen,
		checkoutOnOpen,
		setCheckoutOnOpen,
		wishlistOpen,
		setWishlistOpen,
		quickView,
		openQuickView: setQuickView
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopContext.Provider, {
		value,
		children
	});
}
function useShop() {
	const ctx = (0, import_react.useContext)(ShopContext);
	if (!ctx) throw new Error("useShop must be used inside <ShopProvider>");
	return ctx;
}
function defaultSize(product) {
	return product.sizes.includes("M") ? "M" : product.sizes[0] ?? "";
}
var EMPTY_ADDRESS = {
	label: "Home",
	full_name: "",
	phone: "",
	address_line1: "",
	address_line2: "",
	city: "",
	state: "",
	postal_code: "",
	country: "India"
};
function responseRows(response) {
	const data = response?.data?.data ?? response?.data ?? response;
	if (Array.isArray(data)) return data;
	if (Array.isArray(data?.items)) return data.items;
	if (Array.isArray(data?.data)) return data.data;
	return [];
}
function responseData(response) {
	return response?.data?.data ?? response?.data ?? response;
}
function amountFrom(data, keys) {
	const sources = [
		data?.totals,
		data?.summary,
		data
	];
	for (const source of sources) for (const key of keys) {
		const value = source?.[key];
		if (value == null || value === "") continue;
		const amount = Number(value);
		if (Number.isFinite(amount)) return amount;
	}
}
function CartDrawer() {
	const navigate = useNavigate();
	const { lines, totals, setQty, removeLine, reloadCart, cartOpen, setCartOpen, checkoutOnOpen, setCheckoutOnOpen } = useShop();
	const [step, setStep] = (0, import_react.useState)("cart");
	const [addresses, setAddresses] = (0, import_react.useState)([]);
	const [addressId, setAddressId] = (0, import_react.useState)(null);
	const [addressForm, setAddressForm] = (0, import_react.useState)(EMPTY_ADDRESS);
	const [addingAddress, setAddingAddress] = (0, import_react.useState)(false);
	const [coupon, setCoupon] = (0, import_react.useState)("");
	const [quote, setQuote] = (0, import_react.useState)(null);
	const [order, setOrder] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const openAddresses = (0, import_react.useCallback)(async () => {
		if (!getToken() || getActivePanel() !== "website") {
			await navigate({ to: "/login" });
			return;
		}
		setBusy(true);
		try {
			const rows = responseRows(await customerApi.addresses());
			setAddresses(rows);
			const preferred = rows.find((item) => item.is_default) || rows[0];
			setAddressId(preferred?.id ? Number(preferred.id) : null);
			setStep("address");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not load saved addresses");
		} finally {
			setBusy(false);
		}
	}, [navigate]);
	(0, import_react.useEffect)(() => {
		if (!cartOpen || !checkoutOnOpen) return;
		setCheckoutOnOpen(false);
		openAddresses();
	}, [
		cartOpen,
		checkoutOnOpen,
		openAddresses,
		setCheckoutOnOpen
	]);
	const saveAddress = async (event) => {
		event.preventDefault();
		setBusy(true);
		try {
			const payload = Object.fromEntries(Object.entries(addressForm).filter(([, value]) => value.trim()));
			const saved = responseData(await customerApi.createAddress(payload));
			const savedId = Number(saved?.id);
			setAddresses((current) => Number.isFinite(savedId) && savedId > 0 ? [...current, saved] : current);
			setAddressId(Number.isFinite(savedId) && savedId > 0 ? savedId : null);
			setAddingAddress(false);
			toast.success("Address saved");
			try {
				const refreshed = responseRows(await customerApi.addresses());
				setAddresses(refreshed);
				if (!Number.isFinite(savedId) || savedId <= 0) {
					const matching = refreshed.find((address) => address.full_name === addressForm.full_name && address.phone === addressForm.phone && address.address_line1 === addressForm.address_line1 && address.postal_code === addressForm.postal_code);
					setAddressId(matching?.id == null ? null : Number(matching.id));
				}
			} catch {
				toast.error("Address was saved, but the saved-address list could not refresh.");
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not save address");
		} finally {
			setBusy(false);
		}
	};
	const preview = async () => {
		if (!addressId) {
			toast.error("Choose or add a delivery address");
			return;
		}
		setBusy(true);
		try {
			const data = responseData(await customerApi.checkout({
				address_id: addressId,
				coupon_code: coupon.trim() || void 0
			}));
			setQuote(data);
			if (data.can_place_order === false || data.can_checkout === false) {
				toast.error("Please resolve the checkout issues shown by the API");
				return;
			}
			setStep("review");
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Could not prepare checkout");
		} finally {
			setBusy(false);
		}
	};
	const placeOrder = async () => {
		if (!addressId || !quote) return;
		if (orderTotal == null || !Number.isFinite(orderTotal)) {
			toast.error("The API did not return a final order total. Refresh checkout before placing the order.");
			return;
		}
		setBusy(true);
		try {
			const response = await customerApi.placeOrder({
				address_id: addressId,
				payment_method: "cod",
				...coupon.trim() ? { coupon_code: coupon.trim() } : {}
			});
			setOrder(responseData(response));
			setStep("success");
			try {
				await reloadCart();
			} catch {
				toast.error("Order was submitted, but the cart could not refresh.");
			}
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "Order could not be placed");
		} finally {
			setBusy(false);
		}
	};
	const close = (open) => {
		setCartOpen(open);
		if (!open) {
			setCheckoutOnOpen(false);
			setStep("cart");
			setQuote(null);
			setOrder(null);
			setAddingAddress(false);
		}
	};
	const orderTotal = amountFrom(quote, [
		"grand_total",
		"total_amount",
		"total"
	]);
	const quoteSubtotal = amountFrom(quote, [
		"subtotal",
		"subtotal_amount",
		"items_subtotal"
	]);
	const quoteDiscount = amountFrom(quote, [
		"discount_total",
		"discount_amount",
		"coupon_discount"
	]);
	const quoteShipping = amountFrom(quote, [
		"shipping",
		"shipping_amount",
		"shipping_cost",
		"delivery_fee"
	]);
	const quoteTax = amountFrom(quote, [
		"tax",
		"tax_amount",
		"total_tax"
	]);
	const quoteItems = responseRows({ data: quote?.items ?? quote?.line_items ?? quote?.cart?.items });
	const selectedAddress = addresses.find((item) => Number(item.id) === addressId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: cartOpen,
		onOpenChange: close,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "flex w-full flex-col gap-0 bg-background p-0 sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 border-b border-border bg-card px-5 pb-4 pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 pr-8",
					children: [step !== "cart" && step !== "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setStep(step === "review" ? "address" : "cart"),
						"aria-label": "Back",
						className: "rounded-full p-1 hover:bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
						className: "font-display text-xl font-extrabold",
						children: step === "success" ? "Order placed" : step === "address" ? "Delivery address" : step === "review" ? "Review checkout" : "Your cart"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: step === "cart" ? "Cart items and totals come from your account." : "Checkout details are validated by the marketplace API." })]
			}), step === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-2xl font-extrabold",
						children: "Order submitted"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Order ",
							String(order?.order_number || order?.id || ""),
							" was returned by the API."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "brand",
						onClick: () => close(false),
						children: "Continue shopping"
					})
				]
			}) : step === "cart" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 space-y-3 overflow-y-auto px-5 py-4",
				children: lines.length ? lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex gap-3 rounded-xl bg-card p-3 shadow-card",
					children: [line.product.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: line.product.image,
						alt: line.product.name,
						className: "h-24 w-20 shrink-0 rounded-lg object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "line-clamp-2 text-sm font-semibold",
								children: line.product.name
							}),
							line.size && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: line.size
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 font-extrabold",
								children: formatINR(line.product.price * line.qty)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-auto flex items-center justify-between pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center rounded-full border border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setQty(line.key, line.qty - 1),
											className: "grid size-8 place-items-center",
											"aria-label": "Decrease quantity",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-7 text-center text-sm font-bold",
											children: line.qty
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: line.qty >= 10,
											onClick: () => setQty(line.key, line.qty + 1),
											className: "grid size-8 place-items-center disabled:opacity-40",
											"aria-label": "Increase quantity",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => removeLine(line.key),
									className: "flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), " Remove"]
								})]
							})
						]
					})]
				}, line.key)) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-full flex-col items-center justify-center gap-3 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-10 text-primary" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl font-extrabold",
							children: "Your cart is empty"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Sign in and add a product to load your API cart."
						})
					]
				})
			}), lines.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 border-t border-border bg-card px-5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Cart subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatINR(totals.subtotal) })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "brand",
					className: "w-full",
					disabled: busy,
					onClick: openAddresses,
					children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, "Continue to checkout"]
				})]
			})] }) : step === "address" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-4 overflow-y-auto p-5",
				children: [
					addresses.map((address) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex cursor-pointer gap-3 rounded-xl border border-border bg-card p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							checked: addressId === Number(address.id),
							onChange: () => setAddressId(Number(address.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: address.full_name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								address.address_line1,
								address.address_line2 ? `, ${address.address_line2}` : "",
								", ",
								address.city,
								",",
								" ",
								address.state,
								" ",
								address.postal_code,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								address.phone
							]
						})]
					}, address.id)),
					addingAddress ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: saveAddress,
						className: "space-y-3 rounded-xl bg-card p-4",
						children: [Object.entries(EMPTY_ADDRESS).map(([name]) => name !== "label" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block text-xs font-bold capitalize",
							children: [name.replaceAll("_", " "), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: name !== "address_line2" && name !== "country",
								value: addressForm[name],
								onChange: (event) => setAddressForm((current) => ({
									...current,
									[name]: event.target.value
								})),
								className: "mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal"
							})]
						}, name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							type: "submit",
							children: "Save address"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "w-full",
						onClick: () => setAddingAddress(true),
						children: "Add address"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm font-semibold",
						children: ["Coupon code (optional)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: coupon,
							onChange: (event) => setCoupon(event.target.value),
							className: "mt-1 h-10 w-full rounded-lg border border-input bg-background px-3 font-normal"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "brand",
						className: "w-full",
						disabled: busy || !addressId,
						onClick: preview,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, "Preview checkout"]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-4 overflow-y-auto p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-2 font-bold",
								children: "Delivery address"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: selectedAddress?.full_name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								selectedAddress?.address_line1,
								", ",
								selectedAddress?.city,
								", ",
								selectedAddress?.state,
								" ",
								selectedAddress?.postal_code
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-card p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mb-3 font-bold",
								children: "Order summary"
							}),
							quoteItems.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: quoteItems.map((item, index) => {
									const itemProduct = item.product || item.product_data || {};
									const name = item.product_name || itemProduct.name || item.name;
									const quantity = Number(item.quantity);
									const itemTotal = amountFrom(item, [
										"line_total",
										"total",
										"subtotal"
									]);
									const unitPrice = amountFrom(item, ["unit_price", "price"]);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between gap-3 border-b border-border pb-2 text-sm last:border-b-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "min-w-0",
											children: [
												name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-medium",
													children: String(name)
												}),
												Number.isFinite(quantity) && quantity > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-1 text-muted-foreground",
													children: ["× ", quantity]
												}),
												unitPrice != null && !Number.isFinite(itemTotal) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "ml-2 text-xs text-muted-foreground",
													children: [formatINR(unitPrice), " each"]
												})
											]
										}), itemTotal != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "shrink-0",
											children: formatINR(itemTotal)
										})]
									}, item.id ?? `${name ?? "checkout-item"}-${index}`);
								})
							}) : lines.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-3 border-b border-border pb-2 text-sm last:border-b-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0",
										children: [line.product.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "ml-1 text-muted-foreground",
											children: ["× ", line.qty]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "shrink-0",
										children: formatINR(line.product.price * line.qty)
									})]
								}, line.key))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "The API did not return checkout item details."
							}),
							(quoteSubtotal != null || quoteDiscount != null || quoteShipping != null || quoteTax != null || orderTotal != null) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-3 space-y-2 border-t border-border pt-3 text-sm",
								children: [
									quoteSubtotal != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Subtotal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(quoteSubtotal) })]
									}),
									quoteDiscount != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Discount" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: ["−", formatINR(quoteDiscount)] })]
									}),
									quoteShipping != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Shipping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(quoteShipping) })]
									}),
									quoteTax != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Tax" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(quoteTax) })]
									}),
									orderTotal != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-between border-t border-border pt-2 text-base font-extrabold",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatINR(orderTotal) })]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Payment method: Cash on delivery"
					}),
					orderTotal == null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-xs font-medium text-destructive",
						children: "The API did not return a final total. Refresh checkout before placing the order."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "brand",
						className: "w-full",
						disabled: busy || orderTotal == null,
						onClick: placeOrder,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, "Place order"]
					})
				]
			})]
		})
	});
}
function RatingPill({ rating, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("inline-flex items-center gap-0.5 rounded-full bg-success px-2 py-0.5 text-xs font-bold text-success-foreground", className),
		children: [rating.toFixed(1), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
			className: "size-3 fill-current",
			"aria-hidden": true
		})]
	});
}
function RatingRow({ product }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingPill, { rating: product.rating }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-xs text-muted-foreground",
			children: [formatCount(product.reviews), " Reviews"]
		})]
	});
}
function PriceBlock({ product, size = "md" }) {
	const off = discountPercent(product);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("font-display font-extrabold text-foreground", size === "lg" ? "text-3xl" : "text-lg"),
				children: formatINR(product.price)
			}),
			product.mrp > product.price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("text-muted-foreground line-through", size === "lg" ? "text-base" : "text-xs"),
				children: formatINR(product.mrp)
			}),
			off > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: cn("font-bold text-success", size === "lg" ? "text-base" : "text-xs"),
				children: [off, "% off"]
			})
		]
	});
}
function FreeDeliveryPill() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex w-fit items-center rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground",
		children: "Free Delivery"
	});
}
function CounterBadge({ count }) {
	if (count === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "animate-pop absolute -right-1 -top-1 grid min-w-[17px] place-items-center rounded-full bg-primary px-1 text-[10px] font-extrabold leading-[17px] text-primary-foreground ring-2 ring-white",
		children: count > 99 ? "99+" : count
	}, count);
}
function Logo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/",
		className: "flex shrink-0 items-center gap-2",
		"aria-label": "Shopsy Bazaar home",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-8 place-items-center rounded-full bg-hero font-display text-base font-extrabold text-primary-foreground shadow-brand sm:size-9 sm:text-lg",
			children: "S"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "font-display text-lg font-extrabold leading-none tracking-tight text-foreground sm:text-xl",
			children: ["shopsy", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-marigold-deep",
				children: "bazaar"
			})]
		})]
	});
}
function SiteHeader({ query, onQueryChange, onPillSelect, categories }) {
	const { totals, wishlist, setCartOpen, setWishlistOpen } = useShop();
	const [account, setAccount] = (0, import_react.useState)(null);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (getToken()) authApi.me().then(setAccount).catch(() => {
			clearToken();
			setAccount(null);
		});
	}, []);
	const signOut = async () => {
		try {
			if (getToken()) await authApi.logout();
		} catch {}
		clearToken();
		setAccount(null);
		toast("Signed out");
	};
	const searchBox = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		role: "search",
		onSubmit: (event) => {
			event.preventDefault();
			document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
		},
		className: "relative w-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-muted-foreground" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "search",
				value: query,
				onChange: (event) => onQueryChange(event.target.value),
				placeholder: "Search the marketplace",
				"aria-label": "Search products",
				className: "h-10 w-full rounded-full border border-border bg-white pl-10 pr-10 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden"
			}),
			query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onQueryChange(""),
				"aria-label": "Clear search",
				className: "absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-border/80 bg-white/95 shadow-[0_2px_10px_#21102a0a] backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-[62px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "ml-2 hidden items-center gap-1 xl:flex",
					"aria-label": "Main navigation",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "rounded-full bg-primary/10 px-3.5 py-2 text-xs font-bold text-primary",
							children: "Home"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#products",
							className: "rounded-full px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted",
							children: "Products"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer list-none items-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted",
								children: ["Categories ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-3.5 transition group-open:rotate-180" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute left-0 top-full z-50 mt-2 grid min-w-52 gap-1 rounded-2xl border border-border bg-white p-2 shadow-xl",
								children: categories.length ? categories.slice(0, 8).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onPillSelect(category.slug),
									className: "rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-primary/5 hover:text-primary",
									children: category.label
								}, category.slug)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-3 py-2 text-xs text-muted-foreground",
									children: "Categories will appear when the catalog loads."
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden min-w-0 flex-1 lg:block xl:max-w-[260px]",
					children: searchBox
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSearchOpen((open) => !open),
							"aria-label": searchOpen ? "Close search" : "Open search",
							className: "grid size-9 place-items-center rounded-full text-foreground hover:bg-muted lg:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-[18px]" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setWishlistOpen(true),
							"aria-label": `Wishlist${wishlist.length ? `, ${wishlist.length} items` : ""}`,
							className: "relative grid size-9 place-items-center rounded-full text-foreground hover:bg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-[19px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CounterBadge, { count: wishlist.length })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCartOpen(true),
							"aria-label": `Cart${totals.itemCount ? `, ${totals.itemCount} items` : ""}`,
							className: "relative grid size-9 place-items-center rounded-full text-foreground hover:bg-muted",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-[19px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CounterBadge, { count: totals.itemCount })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 hidden h-7 w-px bg-border sm:block" }),
						account ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [account.role === "customer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/profile",
							className: "grid size-9 place-items-center rounded-full text-foreground hover:bg-muted sm:hidden",
							"aria-label": "My profile",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-[19px]" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "group relative hidden sm:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "flex items-center gap-2 rounded-full px-2 py-1.5 text-left hover:bg-muted",
								"aria-label": "Account menu",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-8 place-items-center rounded-full border border-border bg-white text-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "hidden max-w-32 leading-tight lg:block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-xs font-bold",
											children: account.first_name || account.name || "Account"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-[10px] text-muted-foreground",
											children: account.email || "Signed in"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "hidden size-3.5 lg:block" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "invisible absolute right-0 top-full z-50 mt-1 min-w-48 translate-y-1 rounded-xl border border-border bg-white p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
								children: [
									account.role === "customer" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/profile",
										className: "block rounded-lg px-3 py-2 text-sm hover:bg-muted",
										children: "My profile"
									}),
									(account.role === "admin" || account.role === "super_admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/admin/$section",
										params: { section: "dashboard" },
										className: "block rounded-lg px-3 py-2 text-sm hover:bg-muted",
										children: "Admin dashboard"
									}),
									account.role === "vendor" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/vendor/$section",
										params: { section: "dashboard" },
										className: "block rounded-lg px-3 py-2 text-sm hover:bg-muted",
										children: "Vendor dashboard"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: signOut,
										className: "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Sign out"]
									})
								]
							})]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "grid size-9 place-items-center rounded-full text-foreground hover:bg-muted",
							"aria-label": "Sign in",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "size-[19px]" })
						})
					]
				})
			]
		}), searchOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-border px-4 py-2 lg:hidden",
			children: searchBox
		})]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-4 bg-[#21132c] text-white",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr] lg:gap-12 lg:py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-xs text-xs leading-relaxed text-white/70",
				children: "A marketplace for exploring products from connected sellers. Catalog and account details are served by the marketplace API."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-3 text-xs font-extrabold uppercase tracking-wide text-white/90",
				children: "Shop"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "space-y-2 text-xs text-white/70",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#products",
						className: "hover:text-white",
						children: "All products"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#products",
						className: "hover:text-white",
						children: "Browse categories"
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/login",
						className: "hover:text-white",
						children: "Customer sign in"
					}) })
				]
			})] })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-white/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-[10px] text-white/60 sm:px-6 sm:text-xs",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Shopsy Bazaar"
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Product and account information is provided by the connected marketplace API." })]
			})
		})]
	});
}
function WishlistDrawer() {
	const { wishlist, wishlistOpen, setWishlistOpen, toggleWishlist, openQuickView, addToCart } = useShop();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: wishlistOpen,
		onOpenChange: setWishlistOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "flex w-full flex-col gap-0 bg-background p-0 sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border bg-card px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetTitle, {
					className: "font-display text-xl font-extrabold text-foreground",
					children: [
						"Wishlist (",
						wishlist.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
					className: "text-sm text-muted-foreground",
					children: "Products you've saved for later"
				})]
			}), wishlist.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-20 place-items-center rounded-full bg-primary-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-9 text-primary" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-xl font-extrabold text-foreground",
						children: "No saved items yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted-foreground",
						children: "Tap the heart on any product to save it here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex-1 space-y-3 overflow-y-auto px-5 py-4",
				children: wishlist.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "relative flex gap-3 rounded-xl bg-card p-3 shadow-card",
					children: [
						p.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "shrink-0 cursor-pointer",
							onClick: () => {
								setWishlistOpen(false);
								openQuickView(p);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.image,
								alt: p.name,
								className: "h-24 w-20 rounded-lg object-cover"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-1 flex-col gap-1 pr-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "line-clamp-2 text-sm font-semibold text-foreground",
									children: p.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceBlock, { product: p }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "soft",
									size: "sm",
									className: "mt-auto w-fit",
									onClick: () => {
										addToCart(p, defaultSize(p));
										toggleWishlist(p);
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, {}), " Move to Cart"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => toggleWishlist(p),
							"aria-label": "Remove from wishlist",
							className: "absolute right-2 top-2 cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
						})
					]
				}, p.id))
			})]
		})
	});
}
//#endregion
export { formatINR as C, filterProducts as S, useShop as T, SiteFooter as _, Logo as a, activeFilterCount as b, RATING_OPTIONS as c, Sheet as d, SheetContent as f, ShopProvider as g, SheetTrigger as h, FreeDeliveryPill as i, RatingRow as l, SheetTitle as m, DISCOUNT_OPTIONS as n, PRICE_RANGES as o, SheetDescription as p, EMPTY_FILTERS as r, PriceBlock as s, CartDrawer as t, SORT_OPTIONS as u, SiteHeader as v, sortProducts as w, defaultSize as x, WishlistDrawer as y };
