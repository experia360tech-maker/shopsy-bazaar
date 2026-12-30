import { i as __toESM } from "../_runtime.mjs";
import { d as toStoreProduct, l as publicApi } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as CheckboxIndicator, p as require_jsx_runtime, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as cn, t as Button } from "./button-zOf3hx4V.mjs";
import { C as PackageCheck, F as Heart, H as ChevronDown, K as Boxes, N as Layers, U as Check, V as ChevronUp, Y as ArrowRight, b as Plus, d as Star, f as Sparkles, g as ShieldCheck, h as ShoppingBag, l as Tag, m as ShoppingCart, n as X, o as Truck, p as SlidersHorizontal, q as BadgeCheck, t as Zap, u as Store, w as Minus } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { S as filterProducts, T as useShop, _ as SiteFooter, b as activeFilterCount, c as RATING_OPTIONS, d as Sheet, f as SheetContent, g as ShopProvider, h as SheetTrigger, i as FreeDeliveryPill, l as RatingRow, m as SheetTitle, n as DISCOUNT_OPTIONS, o as PRICE_RANGES, p as SheetDescription, r as EMPTY_FILTERS, s as PriceBlock, t as CartDrawer, u as SORT_OPTIONS, v as SiteHeader, w as sortProducts, x as defaultSize, y as WishlistDrawer } from "./WishlistDrawer-Ck66OrGL.mjs";
import { t as Route } from "./routes-Ctkm2C32.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-MJ7v_X_w.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
function Section({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border-b border-border py-4 last:border-b-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
			className: "mb-3 font-sans text-xs font-bold uppercase tracking-wider text-foreground",
			children: title
		}), children]
	});
}
function Chip({ active, onClick, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		"aria-pressed": active,
		className: cn("inline-flex cursor-pointer items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition", active ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-foreground hover:border-primary/50"),
		children
	});
}
function FilterPanel({ filters, onChange, categories, products }) {
	const countByCategory = products.reduce((acc, product) => {
		if (product.category) acc[product.category] = (acc[product.category] ?? 0) + 1;
		return acc;
	}, {});
	const availableCategories = categories.filter((category) => (countByCategory[category.slug] ?? countByCategory[category.id] ?? 0) > 0);
	const toggleCategory = (id) => onChange({
		...filters,
		categories: filters.categories.includes(id) ? filters.categories.filter((c) => c !== id) : [...filters.categories, id]
	});
	const togglePrice = (id) => onChange({
		...filters,
		priceRanges: filters.priceRanges.includes(id) ? filters.priceRanges.filter((r) => r !== id) : [...filters.priceRanges, id]
	});
	const count = activeFilterCount(filters);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between pb-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg font-extrabold text-foreground",
				children: "Filters"
			}), count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onChange({
					...EMPTY_FILTERS,
					query: filters.query
				}),
				className: "cursor-pointer text-xs font-bold uppercase tracking-wide text-primary hover:underline",
				children: [
					"Clear all (",
					count,
					")"
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Category",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "scrollbar-none flex gap-2 overflow-x-auto pb-1",
				children: availableCategories.map((c) => {
					const id = `cat-${c.slug}`;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: id,
						className: cn("inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-xs font-semibold transition", filters.categories.includes(c.slug) ? "border-primary bg-primary-soft text-primary" : "border-border bg-card text-foreground hover:border-primary/50"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id,
								checked: filters.categories.includes(c.slug),
								onCheckedChange: () => toggleCategory(c.slug),
								className: "sr-only"
							}),
							c.label,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-muted-foreground",
								children: countByCategory[c.slug] ?? countByCategory[c.id] ?? 0
							})
						]
					}, c.slug);
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Price",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: PRICE_RANGES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
					active: filters.priceRanges.includes(r.id),
					onClick: () => togglePrice(r.id),
					children: r.label
				}, r.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Customer Rating",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: RATING_OPTIONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
					active: filters.minRating === r,
					onClick: () => onChange({
						...filters,
						minRating: filters.minRating === r ? null : r
					}),
					children: [
						r.toFixed(1),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "size-3 fill-marigold text-marigold" }),
						" & above"
					]
				}, r))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "Discount",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: DISCOUNT_OPTIONS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Chip, {
					active: filters.minDiscount === d,
					onClick: () => onChange({
						...filters,
						minDiscount: filters.minDiscount === d ? null : d
					}),
					children: [d, "% or more"]
				}, d))
			})
		})
	] });
}
function HeroBanner({ product }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative overflow-hidden border-y border-primary/10 bg-[linear-gradient(110deg,#fff8fc_0%,#fceafa_54%,#f7e8fb_100%)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -left-24 bottom-[-10rem] size-[28rem] rounded-full bg-primary/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute right-[19%] top-[-12rem] size-[32rem] rounded-full bg-primary/10 blur-3xl" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto grid max-w-7xl items-center gap-2 px-5 py-9 sm:px-8 sm:py-12 lg:min-h-[340px] lg:grid-cols-[1.03fr_.97fr] lg:gap-6 lg:py-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "z-10 flex flex-col items-start gap-4 sm:gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/75 px-3 py-1.5 text-xs font-bold text-primary shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { className: "size-4" }), " Shopsy Bazaar Marketplace"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "max-w-[620px] font-display text-[2.65rem] font-extrabold leading-[.98] tracking-[-.045em] text-foreground sm:text-5xl lg:text-[3.2rem]",
							children: ["Shop the live", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-primary",
								children: "marketplace catalog"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md text-sm leading-relaxed text-foreground/80 sm:text-base",
							children: "Discover products from across the marketplace, with current prices and availability from our catalog."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto mt-5 flex h-[250px] w-full max-w-[560px] items-center justify-center sm:h-[310px] lg:mt-0 lg:h-[360px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute right-[4%] top-[5%] aspect-square w-[74%] rounded-full bg-[linear-gradient(145deg,#e6b9ed,#bd7bd2)] shadow-[inset_0_0_0_1px_#ffffff80]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-[6%] right-[1%] h-[23%] w-[91%] rounded-[50%] border-t-[10px] border-white/70 bg-[linear-gradient(180deg,#fff_0%,#e9ddec_100%)] shadow-xl" }),
						product?.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: product.image,
							alt: product.name,
							className: "absolute right-[4%] top-[2%] z-[1] h-[88%] w-[80%] rounded-[2rem] object-contain drop-shadow-[0_20px_18px_#38123a35]"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative z-[1] grid size-44 place-items-center rounded-[2rem] border border-white/80 bg-white/70 text-primary shadow-xl sm:size-56",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-20 stroke-[1.2] sm:size-24" })
						}),
						product && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute bottom-[13%] left-[2%] z-10 max-w-[75%] rounded-2xl border border-white/70 bg-white/90 px-4 py-2.5 shadow-lg backdrop-blur",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "line-clamp-1 text-xs font-bold text-foreground sm:text-sm",
								children: product.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: product.categoryLabel || "From the live catalog"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute left-[6%] top-[10%] z-10 grid size-[76px] rotate-[-10deg] place-items-center rounded-[38%] bg-primary text-center text-[11px] font-extrabold leading-tight text-primary-foreground shadow-lg sm:size-[88px] sm:text-xs",
							children: [
								"Live",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"catalog"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute right-[2%] top-[10%] h-14 w-14 rounded-full border-[9px] border-white/40" })
					]
				})]
			})
		]
	});
}
function ProductCard({ product }) {
	const { isWishlisted, toggleWishlist, addToCart, openQuickView } = useShop();
	const saved = isWishlisted(product.id);
	const canOpenOrAdd = product.variants?.length ? product.variants.some((variant) => variant.inStock && (variant.stock == null || variant.stock > 0)) : product.inStock && (product.stock == null || product.stock > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => openQuickView(product),
				className: "relative block h-60 w-full cursor-pointer overflow-hidden bg-muted text-left sm:h-72 xl:h-80",
				"aria-label": `Quick view ${product.name}`,
				children: [product.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.image,
					alt: product.name,
					loading: "lazy",
					className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute inset-x-0 bottom-0 translate-y-full bg-primary/90 py-2 text-center text-xs font-bold uppercase tracking-wider text-primary-foreground transition-transform duration-300 group-hover:translate-y-0",
					children: "Quick View"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => toggleWishlist(product),
				"aria-label": saved ? "Remove from wishlist" : "Add to wishlist",
				"aria-pressed": saved,
				className: "absolute right-2 top-2 grid size-9 cursor-pointer place-items-center rounded-full bg-card/90 shadow-sm backdrop-blur transition-transform hover:scale-110",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-[18px]", saved ? "animate-pop fill-primary text-primary" : "text-foreground") }, String(saved))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col gap-1.5 p-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "line-clamp-1 font-sans text-sm font-medium tracking-normal text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-left hover:text-primary",
							onClick: () => openQuickView(product),
							children: product.name
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceBlock, { product }),
					product.freeDelivery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FreeDeliveryPill, {}),
					(product.rating > 0 || product.reviews > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingRow, { product }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "brand-outline",
						size: "sm",
						className: "mt-auto w-full",
						disabled: !canOpenOrAdd,
						onClick: () => {
							if (product.variants?.length || product.sizes.length > 1) openQuickView(product);
							else addToCart(product, defaultSize(product));
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, {}), " Add to Cart"]
					})
				]
			})
		]
	});
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-overlay backdrop-blur-[2px]  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function QuickViewModal() {
	const { quickView, openQuickView, addToCart, toggleWishlist, isWishlisted, setCartOpen, setCheckoutOnOpen } = useShop();
	const [size, setSize] = (0, import_react.useState)(null);
	const [selectedVariant, setSelectedVariant] = (0, import_react.useState)(null);
	const [selectedImage, setSelectedImage] = (0, import_react.useState)("");
	const [detail, setDetail] = (0, import_react.useState)(null);
	const [rawDetail, setRawDetail] = (0, import_react.useState)(null);
	const [sizeError, setSizeError] = (0, import_react.useState)(false);
	const [quantity, setQuantity] = (0, import_react.useState)(1);
	const [addingToCart, setAddingToCart] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setDetail(null);
		setRawDetail(null);
		setSelectedVariant(null);
		setSelectedImage("");
		setQuantity(1);
		setAddingToCart(false);
		setSizeError(false);
		if (!quickView?.slug) return;
		let active = true;
		publicApi.product(quickView.slug).then((response) => {
			const raw = response?.data?.data || response?.data || response;
			if (active && raw?.id != null) {
				setRawDetail(raw);
				setDetail(toStoreProduct(raw));
			}
		}).catch((error) => toast.error(error instanceof Error ? error.message : "Product details unavailable"));
		return () => {
			active = false;
		};
	}, [quickView]);
	const product = detail?.id === quickView?.id ? detail : quickView;
	const gallery = (0, import_react.useMemo)(() => {
		if (!product) return [];
		const variantImages = product.variants?.map((variant) => variant.image) || [];
		return [...new Set([
			...product.images || [],
			product.image,
			...variantImages
		].filter((image) => Boolean(image)))];
	}, [product]);
	(0, import_react.useEffect)(() => {
		setSizeError(false);
		setSize(product && product.sizes.length === 1 ? product.sizes[0] ?? null : null);
		setSelectedVariant(null);
		setSelectedImage(product?.image || "");
	}, [product]);
	if (!product) return null;
	const saved = isWishlisted(product.id);
	const selected = product.variants?.find((variant) => variant.id === selectedVariant);
	const activeImage = selected?.image || selectedImage || product.image;
	const hasOptions = Boolean(product.variants?.length || product.sizes.length);
	const hasColorOptions = Boolean(product.variants?.some((variant) => variant.color));
	const availableStock = selected?.stock ?? product.stock;
	const maxQuantity = availableStock == null || !Number.isFinite(availableStock) ? 10 : Math.max(0, Math.min(10, availableStock));
	const canAddProduct = maxQuantity > 0 && (product.variants?.length ? selected ? selected.inStock : product.variants.some((variant) => variant.inStock) : product.inStock);
	const fields = [
		{
			label: "SKU",
			value: product.code
		},
		{
			label: "Category",
			value: product.categoryLabel
		},
		{
			label: "Brand",
			value: rawDetail?.brand
		},
		{
			label: "Fabric",
			value: rawDetail?.material || product.fabric
		},
		{
			label: "Length",
			value: rawDetail?.length
		},
		{
			label: "Pattern",
			value: rawDetail?.pattern
		},
		{
			label: "Availability",
			value: product.inStock ? "In stock" : "Out of stock"
		}
	].filter((field) => field.value != null && String(field.value).trim());
	const handleAdd = async (goToCart) => {
		const variant = product.variants?.find((item) => item.id === selectedVariant);
		if (product.variants?.length && !variant || product.sizes.length > 0 && !product.variants?.length && !size) {
			setSizeError(true);
			return;
		}
		if ((variant ? !variant.inStock : !product.inStock) || quantity > maxQuantity) {
			toast.error("This option is out of stock");
			return;
		}
		const chosen = variant ? {
			...product,
			id: variant.id,
			price: variant.price ?? product.price,
			mrp: variant.mrp ?? product.mrp,
			image: variant.image || product.image,
			inStock: variant.inStock
		} : product;
		setAddingToCart(true);
		try {
			if (await addToCart(chosen, variant?.label || size || "", quantity)) {
				openQuickView(null);
				if (goToCart) {
					setCheckoutOnOpen(true);
					setCartOpen(true);
				}
			}
		} finally {
			setAddingToCart(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open: !!quickView,
		onOpenChange: (open) => !open && openQuickView(null),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "max-h-[94vh] w-[96vw] max-w-[1320px] overflow-y-auto border-0 bg-card p-0 shadow-2xl sm:rounded-[1.6rem]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-h-0 lg:grid-cols-[minmax(0,1.03fr)_minmax(0,.97fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "grid gap-3 bg-[#faf7fa] p-3 sm:grid-cols-[68px_minmax(0,1fr)] sm:gap-4 sm:p-5 lg:min-h-[min(78vh,760px)] lg:p-5",
					children: [gallery.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "order-2 flex gap-2 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-y-auto sm:overflow-x-hidden",
						children: gallery.map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSelectedImage(image),
							"aria-label": `Show product image ${index + 1}`,
							"aria-pressed": activeImage === image,
							className: cn("h-[72px] w-[62px] shrink-0 overflow-hidden rounded-xl border-2 bg-white transition sm:h-[86px] sm:w-[68px]", activeImage === image ? "border-primary ring-2 ring-primary/10" : "border-transparent hover:border-primary/40"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: image,
								alt: "",
								className: "h-full w-full object-cover"
							})
						}, `${image}-${index}`))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative order-1 h-[min(58vh,560px)] min-h-[320px] overflow-hidden rounded-2xl bg-muted sm:order-2 lg:h-[min(78vh,760px)]",
						children: [activeImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: activeImage,
							alt: product.name,
							className: "absolute inset-0 h-full w-full object-contain sm:object-cover"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-0 grid place-items-center text-sm text-muted-foreground",
							children: "Product image unavailable"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => toggleWishlist(product),
							"aria-label": saved ? "Remove from wishlist" : "Add to wishlist",
							className: "absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white/95 text-foreground shadow-md hover:text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-5", saved && "fill-primary text-primary") })
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex min-w-0 flex-col gap-4 p-5 sm:p-7 lg:max-h-[min(82vh,790px)] lg:overflow-y-auto lg:pr-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "pr-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-extrabold uppercase tracking-wide text-primary",
									children: [product.categoryLabel, product.code].filter(Boolean).join(" · ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
									className: "mt-1 font-display text-2xl font-extrabold leading-tight text-foreground sm:text-3xl",
									children: product.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
									className: "mt-1 text-sm text-muted-foreground",
									children: product.supplier ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										"Sold by",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: product.supplier
										})
									] }) : "Product details from the marketplace catalog"
								})
							]
						}),
						(product.rating > 0 || product.reviews > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-x-4 gap-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RatingRow, { product }), rawDetail?.sold_count != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-sm text-muted-foreground",
								children: [String(rawDetail.sold_count), " sold"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceBlock, {
							product: selected ? {
								...product,
								price: selected.price ?? product.price,
								mrp: selected.mrp ?? product.mrp
							} : product,
							size: "lg"
						}),
						hasOptions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-extrabold text-foreground",
								children: hasColorOptions ? "Color / Variant" : "Choose an option"
							}), sizeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-destructive",
								role: "alert",
								children: "Select an option to continue"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: product.variants?.length ? product.variants.map((variant, index) => {
								const label = variant.label || variant.color || variant.size || `Option ${index + 1}`;
								const chosen = selectedVariant === variant.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: !variant.inStock || variant.stock != null && variant.stock <= 0,
									onClick: () => {
										setSelectedVariant(variant.id);
										setSize(variant.label);
										setSelectedImage(variant.image || product.image);
										if (variant.stock != null || product.stock != null) setQuantity((current) => Math.max(1, Math.min(current, variant.stock ?? product.stock ?? 10, 10)));
										setSizeError(false);
									},
									"aria-pressed": chosen,
									className: cn("group relative overflow-hidden rounded-xl border-2 bg-white transition disabled:cursor-not-allowed disabled:opacity-45", variant.image ? "h-[76px] w-[68px]" : "min-h-10 rounded-full px-4", chosen ? "border-primary ring-2 ring-primary/10" : "border-border hover:border-primary/50"),
									children: [variant.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: variant.image,
										alt: label,
										className: "h-full w-full object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "sr-only",
										children: label
									})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold",
										children: label
									}), chosen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-primary text-white",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[10px]",
											children: "✓"
										})
									})]
								}, variant.id);
							}) : product.sizes.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSize(option);
									setSizeError(false);
								},
								"aria-pressed": size === option,
								className: cn("min-w-12 rounded-full border px-4 py-2 text-sm font-bold", size === option ? "border-primary bg-primary text-white" : "border-border hover:border-primary"),
								children: option
							}, option))
						})] }),
						fields.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl bg-primary/5 p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "mb-3 inline-flex items-center gap-2 font-display text-base font-extrabold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "size-4 text-primary" }), " Product Details"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "grid gap-x-5 gap-y-2 text-sm sm:grid-cols-2",
									children: fields.map(({ label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
											className: "text-[11px] text-muted-foreground",
											children: label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
											className: "truncate font-semibold text-foreground",
											children: String(value)
										})]
									}, label))
								}),
								product.details.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-1 border-t border-primary/10 pt-3 text-xs leading-relaxed text-muted-foreground",
									children: product.details.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: line }, `${index}-${line}`))
								})
							]
						}),
						product.freeDelivery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-xl bg-primary/5 px-4 py-3 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-5 text-primary" }), " Free delivery available for this product"]
						}),
						!product.freeDelivery && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-xl bg-muted/60 px-4 py-3 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-4 shrink-0 text-primary" }), " Availability and fulfillment details are provided by the marketplace."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-auto grid gap-3 pt-1 sm:grid-cols-[150px_1fr_1fr] sm:items-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-xs font-bold",
									children: ["Quantity", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "mt-1 flex h-12 items-center justify-between rounded-xl border border-border bg-white px-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: quantity <= 1,
												onClick: () => setQuantity((value) => Math.max(1, value - 1)),
												"aria-label": "Decrease quantity",
												className: "grid size-8 place-items-center rounded-lg hover:bg-muted disabled:opacity-40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-4" })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-sm font-extrabold",
												children: quantity
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: quantity >= maxQuantity,
												onClick: () => setQuantity((value) => Math.min(maxQuantity, value + 1)),
												"aria-label": "Increase quantity",
												className: "grid size-8 place-items-center rounded-lg hover:bg-muted disabled:opacity-40",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" })
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "brand-outline",
									size: "lg",
									className: "h-12 rounded-full",
									disabled: !canAddProduct || addingToCart,
									onClick: () => void handleAdd(false),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-4" }),
										" ",
										addingToCart ? "Adding…" : "Add to Cart"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "brand",
									size: "lg",
									className: "h-12 rounded-full",
									disabled: !canAddProduct || addingToCart,
									onClick: () => void handleAdd(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4 fill-current" }), " Buy Now"]
								})
							]
						})
					]
				})]
			})
		})
	});
}
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[placeholder]:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
function pillFromFilters(f) {
	if (f.maxPrice === 299 && f.categories.length === 0) return "under-299";
	if (f.maxPrice !== null) return null;
	if (f.categories.length === 0) return "all";
	if (f.categories.length === 1) return f.categories[0] ?? null;
	return null;
}
async function fetchAllProducts() {
	const perPage = 50;
	const first = await publicApi.products({
		per_page: perPage,
		page: 1
	});
	const lastPage = Math.max(1, Number(first?.meta?.last_page || 1));
	return [first, ...await Promise.all(Array.from({ length: lastPage - 1 }, (_, index) => publicApi.products({
		per_page: perPage,
		page: index + 2
	})))].flatMap((response) => Array.isArray(response?.data) ? response.data : []);
}
function CategoryRibbon({ categories, activePill, onSelect }) {
	const icons = [
		Layers,
		Sparkles,
		Store,
		Tag,
		Boxes
	];
	const visibleCategories = categories.slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		"aria-label": "Browse categories",
		className: "scrollbar-none mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-4 sm:px-6 sm:py-5",
		children: [[{
			id: "all",
			label: "All"
		}, ...visibleCategories.map((category) => ({
			id: category.slug,
			label: category.label
		}))].map((item, index) => {
			const Icon = icons[index % icons.length] ?? Layers;
			const active = activePill === item.id;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onSelect(item.id),
				"aria-pressed": active,
				className: `inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition sm:px-5 sm:py-2.5 sm:text-sm ${active ? "border-primary bg-primary text-primary-foreground shadow-brand" : "border-border bg-white text-foreground hover:border-primary/40 hover:text-primary"}`,
				children: [index > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-primary" }), item.label]
			}, item.id);
		}), categories.length > 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "relative shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
				className: "flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-border bg-white px-4 py-2 text-xs font-bold text-foreground hover:border-primary/40 sm:px-5 sm:py-2.5 sm:text-sm",
				children: ["More ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "size-4" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute right-0 top-full z-20 mt-2 grid min-w-48 gap-1 rounded-xl border border-border bg-white p-2 shadow-xl",
				children: categories.slice(5).map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => onSelect(category.slug),
					className: "rounded-lg px-3 py-2 text-left text-sm hover:bg-primary/5 hover:text-primary",
					children: category.label
				}, category.slug))
			})]
		})]
	});
}
function FeaturedCategories({ categories, products, onSelect }) {
	const cards = categories.map((category) => ({
		category,
		product: products.find((item) => item.category === category.slug && item.image)
	})).filter((item) => item.product).slice(0, 3);
	if (!cards.length) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": "Featured categories",
		className: "mx-auto grid max-w-7xl gap-3 px-4 pb-7 sm:grid-cols-3 sm:px-6",
		children: cards.map(({ category, product }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => onSelect(category.slug),
			className: `group relative flex h-32 overflow-hidden rounded-2xl text-left sm:h-36 ${index === 1 ? "bg-[#f9e5dd]" : index === 2 ? "bg-[#f2e6f8]" : "bg-[#fbe8e2]"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "relative z-10 flex w-[61%] flex-col items-start justify-center gap-2 p-4 sm:p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "line-clamp-2 font-display text-lg font-extrabold leading-tight text-foreground sm:text-xl",
						children: category.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-medium text-foreground/75",
						children: "Explore the collection"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-[10px] font-bold text-primary-foreground",
						children: ["Shop category ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3" })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "absolute inset-y-0 right-0 w-[49%] overflow-hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product?.image,
					alt: product?.name || category.label,
					loading: "lazy",
					className: "h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/10" })]
			})]
		}, category.slug))
	});
}
function HomeTrust() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mx-auto max-w-7xl px-4 pb-5 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "py-8 sm:py-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-center font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl",
				children: ["Why shop ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: "Shopsy Bazaar?"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-2",
				children: [
					{
						icon: BadgeCheck,
						title: "Marketplace catalog",
						subtitle: "Products from multiple sellers"
					},
					{
						icon: Sparkles,
						title: "Current listings",
						subtitle: "Availability from the API"
					},
					{
						icon: Tag,
						title: "Product details",
						subtitle: "Prices and options shown"
					},
					{
						icon: ShieldCheck,
						title: "Secure account",
						subtitle: "Sign in for your orders"
					}
				].map(({ icon: Icon, title, subtitle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 border-border px-2 sm:border-r sm:px-4 last:sm:border-r-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-6 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-extrabold text-foreground sm:text-sm",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] leading-relaxed text-muted-foreground sm:text-xs",
						children: subtitle
					})] })]
				}, title))
			})]
		})
	});
}
function Index() {
	const { q = "" } = Route.useSearch();
	const [filters, setFilters] = (0, import_react.useState)(() => ({
		...EMPTY_FILTERS,
		query: q
	}));
	const [sort, setSort] = (0, import_react.useState)("relevance");
	const [products, setProducts] = (0, import_react.useState)([]);
	const [categories, setCategories] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [loadError, setLoadError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		let active = true;
		setLoading(true);
		setLoadError("");
		Promise.allSettled([fetchAllProducts(), publicApi.categories()]).then(([productResult, categoryResult]) => {
			if (productResult.status === "rejected") throw productResult.reason;
			const categoryResponse = categoryResult.status === "fulfilled" ? categoryResult.value : null;
			const productRows = productResult.value;
			const categoryRows = Array.isArray(categoryResponse?.data) ? categoryResponse.data : [];
			const flatten = (rows, parentId = null) => rows.flatMap((row) => {
				const current = {
					id: String(row.id ?? ""),
					slug: String(row.slug ?? ""),
					label: String(row.name ?? ""),
					parentId
				};
				return [current, ...flatten(Array.isArray(row.children) ? row.children : [], current.id)];
			});
			if (active) {
				setProducts(productRows.filter((row) => row?.id != null && row?.name && row?.price != null).map((row) => toStoreProduct(row)));
				setCategories(flatten(categoryRows).filter((category) => category.slug && category.label));
				setLoading(false);
			}
		}).catch((error) => {
			if (active) {
				setLoadError(error instanceof Error ? error.message : "Marketplace API unavailable");
				setLoading(false);
			}
		});
		return () => {
			active = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (loading || loadError) return;
		const availableCategoryIds = new Set(categories.filter((category) => products.some((product) => product.category === category.slug || product.category === category.id)).map((category) => category.slug));
		setFilters((current) => {
			const nextCategories = current.categories.filter((category) => availableCategoryIds.has(category));
			return nextCategories.length === current.categories.length ? current : {
				...current,
				categories: nextCategories
			};
		});
	}, [
		categories,
		loadError,
		loading,
		products
	]);
	const results = (0, import_react.useMemo)(() => sortProducts(filterProducts(products, filters), sort), [
		filters,
		products,
		sort
	]);
	const activePill = pillFromFilters(filters);
	const filterCount = activeFilterCount(filters);
	const scrollToProducts = () => document.getElementById("products")?.scrollIntoView({
		behavior: "smooth",
		block: "start"
	});
	const selectPill = (id) => {
		setFilters((f) => ({
			...f,
			categories: id === "all" || id === "under-299" ? [] : [id],
			maxPrice: id === "under-299" ? 299 : null
		}));
		scrollToProducts();
	};
	const heading = activePill === "under-299" ? "Under ₹299 Store" : activePill && activePill !== "all" ? categories.find((c) => c.slug === activePill)?.label ?? "Products" : "Products For You";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShopProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {
				query: filters.query,
				onQueryChange: (query) => setFilters((f) => ({
					...f,
					query
				})),
				activePill,
				onPillSelect: selectPill,
				categories
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroBanner, { product: products[0] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryRibbon, {
					categories,
					activePill,
					onSelect: selectPill
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedCategories, {
					categories,
					products,
					onSelect: selectPill
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					id: "products",
					className: "mx-auto max-w-7xl scroll-mt-24 px-4 pt-2 sm:px-6 sm:pt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
							className: "sticky top-20 hidden h-fit w-[220px] shrink-0 rounded-2xl border border-border bg-card p-4 shadow-card xl:block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterPanel, {
								filters,
								onChange: setFilters,
								categories,
								products
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-4 flex flex-wrap items-end justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl",
									children: heading
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										results.length,
										" ",
										results.length === 1 ? "product" : "products",
										" in the live catalog",
										filters.query.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											" ",
											"for “",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold text-foreground",
												children: filters.query.trim()
											}),
											"”"
										] })
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											className: "h-10 rounded-full bg-card xl:hidden",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {}),
												" Filters",
												filterCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground",
													children: filterCount
												})
											]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
										side: "left",
										className: "w-[85%] overflow-y-auto bg-card xl:hidden",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
												className: "sr-only",
												children: "Filters"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, {
												className: "sr-only",
												children: "Narrow down products"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterPanel, {
												filters,
												onChange: setFilters,
												categories,
												products
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: sort,
										onValueChange: (v) => setSort(v),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger, {
											className: "h-10 w-[190px] rounded-full bg-card",
											"aria-label": "Sort by",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "Sort:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: SORT_OPTIONS.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: o.id,
											children: o.label
										}, o.id)) })]
									})]
								})]
							}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-2xl border border-border bg-card px-6 py-16 text-center text-sm text-muted-foreground",
								children: "Loading products from the marketplace…"
							}) : loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-destructive/30 bg-card px-6 py-12 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-extrabold",
										children: "Marketplace unavailable"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: loadError
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "brand",
										className: "mt-4",
										onClick: () => window.location.reload(),
										children: "Retry"
									})
								]
							}) : results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "flex min-h-40 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center",
								"aria-live": "polite",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "text-xl font-extrabold text-foreground",
										children: "0 matches found"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "max-w-sm text-sm text-muted-foreground",
										children: "Try a different search or remove a few filters to see more styles."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "brand",
										onClick: () => setFilters(EMPTY_FILTERS),
										children: "Reset filters"
									})
								]
							}, "empty-results") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4",
								children: results.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
							}, "product-results")]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeTrust, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickViewModal, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WishlistDrawer, {})
		]
	}) });
}
//#endregion
export { Index as component };
