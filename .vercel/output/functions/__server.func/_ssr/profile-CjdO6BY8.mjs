import { i as __toESM } from "../_runtime.mjs";
import { a as clearToken, c as getToken, d as toStoreProduct, i as authApi, o as customerApi } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-zOf3hx4V.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { $ as ArrowDownToLine, C as PackageCheck, D as MapPin, F as Heart, G as BriefcaseBusiness, H as ChevronDown, M as LoaderCircle, P as KeyRound, U as Check, b as Plus, g as ShieldCheck, i as UserRound, k as LogOut, m as ShoppingCart, s as Trash2, v as Search, x as Pencil, y as RefreshCcw } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as formatINR, T as useShop, _ as SiteFooter, a as Logo, g as ShopProvider, t as CartDrawer, y as WishlistDrawer } from "./WishlistDrawer-Ck66OrGL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/profile-CjdO6BY8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
function unwrap(value) {
	return value?.data?.data ?? value?.data ?? value;
}
function rows(value) {
	const data = unwrap(value);
	if (Array.isArray(data)) return data;
	if (Array.isArray(data?.items)) return data.items;
	if (Array.isArray(data?.data)) return data.data;
	return [];
}
function dateLabel(value) {
	if (!value) return "—";
	const date = new Date(String(value));
	return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString("en-IN", {
		day: "numeric",
		month: "short",
		year: "numeric"
	});
}
function statusClass(value) {
	const status = String(value || "pending").toLowerCase();
	if ([
		"delivered",
		"completed",
		"paid",
		"approved"
	].includes(status)) return "bg-emerald-50 text-emerald-700";
	if ([
		"cancelled",
		"failed",
		"rejected",
		"refunded"
	].includes(status)) return "bg-rose-50 text-rose-700";
	return "bg-amber-50 text-amber-700";
}
function ProfileTopBar({ user, displayName, onTab }) {
	const navigate = useNavigate();
	const { totals, wishlist, setCartOpen } = useShop();
	const [query, setQuery] = (0, import_react.useState)("");
	const initials = displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((name) => name[0]).join("").toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-[68px] max-w-[1500px] items-center gap-5 px-4 sm:px-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (event) => {
						event.preventDefault();
						navigate({
							to: "/",
							search: { q: query }
						});
					},
					className: "relative hidden max-w-[550px] flex-1 md:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "Search for products, categories and more...",
						"aria-label": "Search marketplace",
						className: "h-12 w-full rounded-xl border border-border bg-white pl-12 pr-4 text-sm outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "ml-auto flex items-center gap-1 sm:gap-2",
					"aria-label": "Account shortcuts",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onTab("orders"),
							className: "flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BriefcaseBusiness, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden lg:inline",
								children: "Orders"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onTab("wishlist"),
							className: "relative flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden lg:inline",
									children: "Wishlist"
								}),
								wishlist.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] leading-4 text-white",
									children: wishlist.length
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCartOpen(true),
							className: "relative flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold hover:bg-muted sm:px-3 sm:text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden lg:inline",
									children: "Cart"
								}),
								totals.itemCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-0 top-0 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] leading-4 text-white",
									children: totals.itemCount
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mx-1 hidden h-8 w-px bg-border sm:block" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer list-none items-center gap-2 rounded-full px-1 py-1.5 hover:bg-muted sm:px-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-primary/15 bg-primary/10 text-xs font-extrabold text-primary",
										children: user?.avatar_url || user?.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: String(user.avatar_url || user.avatar),
											alt: "",
											className: "h-full w-full object-cover"
										}) : initials || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "hidden max-w-40 text-left sm:block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-xs font-bold",
											children: displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block truncate text-[10px] text-muted-foreground",
											children: user?.email
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "hidden size-4 sm:block" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 top-full z-50 mt-2 grid min-w-44 gap-1 rounded-xl border border-border bg-white p-2 shadow-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onTab("overview"),
									className: "rounded-lg px-3 py-2 text-left text-sm hover:bg-muted",
									children: "My profile"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: async () => {
										try {
											await authApi.logout();
										} catch {}
										clearToken();
										await navigate({ to: "/login" });
									},
									className: "flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-primary hover:bg-muted",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Logout"]
								})]
							})]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: (event) => {
				event.preventDefault();
				navigate({
					to: "/",
					search: { q: query }
				});
			},
			className: "relative px-4 pb-3 md:hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-7 top-1/2 size-4 -translate-y-[65%] text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Search products",
				"aria-label": "Search marketplace",
				className: "h-10 w-full rounded-full border border-border bg-white pl-10 pr-3 text-sm outline-none focus:border-primary"
			})]
		})]
	});
}
function CustomerProfile() {
	const navigate = useNavigate();
	const [tab, setTab] = (0, import_react.useState)("overview");
	const [user, setUser] = (0, import_react.useState)(null);
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [addresses, setAddresses] = (0, import_react.useState)([]);
	const [wishlist, setWishlist] = (0, import_react.useState)([]);
	const [returns, setReturns] = (0, import_react.useState)([]);
	const [orderCount, setOrderCount] = (0, import_react.useState)(0);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [savingProfile, setSavingProfile] = (0, import_react.useState)(false);
	const [profileEditing, setProfileEditing] = (0, import_react.useState)(false);
	const [savingPassword, setSavingPassword] = (0, import_react.useState)(false);
	const [passwordOpen, setPasswordOpen] = (0, import_react.useState)(false);
	const [savingAddress, setSavingAddress] = (0, import_react.useState)(false);
	const [editingAddress, setEditingAddress] = (0, import_react.useState)(null);
	const [addressFormOpen, setAddressFormOpen] = (0, import_react.useState)(false);
	const [addressForm, setAddressForm] = (0, import_react.useState)(EMPTY_ADDRESS);
	const [passwordForm, setPasswordForm] = (0, import_react.useState)({
		current_password: "",
		password: "",
		password_confirmation: ""
	});
	const [profileForm, setProfileForm] = (0, import_react.useState)({
		first_name: "",
		last_name: ""
	});
	const [expandedOrder, setExpandedOrder] = (0, import_react.useState)(null);
	const reload = (0, import_react.useCallback)(async () => {
		setLoading(true);
		setError("");
		try {
			if (!getToken()) {
				await navigate({ to: "/login" });
				return;
			}
			const account = unwrap(await authApi.me());
			const role = String(account?.role || "");
			if (role !== "customer") {
				await navigate({ to: role === "vendor" ? "/vendor" : role === "admin" || role === "super_admin" ? "/admin" : "/login" });
				return;
			}
			const [orderResponse, addressResponse, wishlistResponse, returnsResponse] = await Promise.all([
				customerApi.orders({ per_page: 20 }),
				customerApi.addresses(),
				customerApi.wishlist(),
				customerApi.returns()
			]);
			setUser(account);
			setProfileForm({
				first_name: String(account.first_name || ""),
				last_name: String(account.last_name || "")
			});
			setOrders(rows(orderResponse));
			const orderData = unwrap(orderResponse);
			setOrderCount(Number(orderData?.meta?.total ?? orderResponse?.meta?.total ?? rows(orderResponse).length));
			setAddresses(rows(addressResponse));
			setWishlist(rows(wishlistResponse));
			setReturns(rows(returnsResponse));
		} catch (cause) {
			const message = cause instanceof Error ? cause.message : "Could not load your account";
			setError(message);
			if (cause?.status === 401) {
				clearToken();
				await navigate({ to: "/login" });
			}
		} finally {
			setLoading(false);
		}
	}, [navigate]);
	(0, import_react.useEffect)(() => {
		reload();
	}, [reload]);
	const displayName = (0, import_react.useMemo)(() => {
		return [profileForm.first_name, profileForm.last_name].filter(Boolean).join(" ") || String(user?.name || user?.email || "Customer");
	}, [
		profileForm.first_name,
		profileForm.last_name,
		user
	]);
	const saveProfile = async (event) => {
		event.preventDefault();
		setSavingProfile(true);
		try {
			const response = unwrap(await customerApi.profile(profileForm));
			setUser((current) => ({
				...current,
				...response,
				...profileForm
			}));
			setProfileEditing(false);
			toast.success("Profile updated");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not update your profile");
		} finally {
			setSavingProfile(false);
		}
	};
	const savePassword = async (event) => {
		event.preventDefault();
		setSavingPassword(true);
		try {
			await customerApi.changePassword(passwordForm);
			setPasswordForm({
				current_password: "",
				password: "",
				password_confirmation: ""
			});
			toast.success("Password changed");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not change your password");
		} finally {
			setSavingPassword(false);
		}
	};
	const startAddress = (address) => {
		setEditingAddress(address || null);
		setAddressFormOpen(true);
		setAddressForm(address ? {
			label: String(address.label || "Home"),
			full_name: String(address.full_name || ""),
			phone: String(address.phone || ""),
			address_line1: String(address.address_line1 || ""),
			address_line2: String(address.address_line2 || ""),
			city: String(address.city || ""),
			state: String(address.state || ""),
			postal_code: String(address.postal_code || ""),
			country: String(address.country || "India")
		} : EMPTY_ADDRESS);
	};
	const saveAddress = async (event) => {
		event.preventDefault();
		if (!addressForm.full_name.trim() || !addressForm.phone.trim() || !addressForm.address_line1.trim() || !addressForm.city.trim() || !addressForm.state.trim() || !addressForm.postal_code.trim()) {
			toast.error("Complete all required address fields");
			return;
		}
		setSavingAddress(true);
		try {
			if (editingAddress?.id != null) await customerApi.updateAddress(Number(editingAddress.id), addressForm);
			else await customerApi.createAddress(addressForm);
			setEditingAddress(null);
			setAddressFormOpen(false);
			setAddressForm(EMPTY_ADDRESS);
			setAddresses(rows(await customerApi.addresses()));
			toast.success(editingAddress ? "Address updated" : "Address saved");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not save address");
		} finally {
			setSavingAddress(false);
		}
	};
	const deleteAddress = async (address) => {
		if (address.id == null || !window.confirm("Delete this saved address?")) return;
		try {
			await customerApi.deleteAddress(Number(address.id));
			setAddresses((current) => current.filter((item) => item.id !== address.id));
			toast.success("Address removed");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not remove address");
		}
	};
	const makeDefault = async (address) => {
		if (address.id == null) return;
		try {
			await customerApi.setDefaultAddress(Number(address.id));
			setAddresses(rows(await customerApi.addresses()));
			toast.success("Default address updated");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not update default address");
		}
	};
	const openOrder = async (order) => {
		if (order.id == null) {
			setExpandedOrder(order);
			return;
		}
		try {
			setExpandedOrder(unwrap(await customerApi.order(Number(order.id))));
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not load order details");
		}
	};
	const downloadInvoice = async (order) => {
		if (order.id == null) return;
		try {
			const blob = await customerApi.invoice(Number(order.id));
			const url = URL.createObjectURL(blob);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = `shopsy-invoice-${order.order_number || order.id}.html`;
			anchor.click();
			URL.revokeObjectURL(url);
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Invoice download failed");
		}
	};
	const removeWishlist = async (item) => {
		const product = item.product || item;
		const id = item.product_id ?? product.id;
		if (id == null) return;
		try {
			await customerApi.removeWishlist(Number(id));
			setWishlist((current) => current.filter((row) => String(row.product_id ?? row.product?.id ?? row.id) !== String(id)));
			toast.success("Removed from wishlist");
		} catch (cause) {
			toast.error(cause instanceof Error ? cause.message : "Could not remove item");
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ShopProvider, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileTopBar, {
			user,
			displayName,
			onTab: setTab
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "min-h-[68vh] bg-[linear-gradient(180deg,#fcf8fd_0%,#fff_56%)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-start gap-5 lg:grid-cols-[278px_minmax(0,1fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "h-fit rounded-2xl border border-border bg-white p-3 shadow-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "px-3 pb-3 pt-2 font-display text-xl font-extrabold",
							children: "My Account"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							"aria-label": "Account sections",
							className: "grid grid-cols-2 gap-1 lg:grid-cols-1",
							children: [[
								{
									id: "overview",
									label: "My Profile",
									icon: UserRound
								},
								{
									id: "orders",
									label: "My orders",
									icon: PackageCheck
								},
								{
									id: "addresses",
									label: "Addresses",
									icon: MapPin
								},
								{
									id: "wishlist",
									label: "Wishlist",
									icon: Heart
								},
								{
									id: "returns",
									label: "Returns & Refunds",
									icon: RefreshCcw
								}
							].map(({ id, label, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setTab(id),
								"aria-current": tab === id ? "page" : void 0,
								className: `flex items-center gap-3 rounded-xl border-l-[3px] px-3 py-3 text-left text-sm font-semibold transition ${tab === id ? "border-primary bg-primary/10 text-primary" : "border-transparent text-foreground hover:bg-muted"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4" }),
									" ",
									label
								]
							}, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: async () => {
									try {
										await authApi.logout();
									} catch {}
									clearToken();
									await navigate({ to: "/login" });
								},
								className: "mt-2 flex items-center gap-3 border-t border-border px-3 py-4 text-left text-sm font-bold text-primary hover:text-primary-hover lg:col-auto",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Logout"]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [user && !loading && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "relative mb-5 grid gap-5 overflow-hidden rounded-2xl bg-[linear-gradient(110deg,#8f198b,#bb42ae)] p-5 text-white shadow-card sm:grid-cols-[1fr_auto] sm:items-center sm:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -right-10 -top-24 size-64 rounded-full border-[30px] border-white/10" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex min-w-0 items-center gap-4 sm:gap-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-full border-2 border-white/80 bg-white/20 text-2xl font-extrabold sm:size-28",
										children: user.avatar_url || user.avatar ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: String(user.avatar_url || user.avatar),
											alt: "",
											className: "h-full w-full object-cover"
										}) : displayName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase()
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
											className: "truncate font-display text-2xl font-extrabold sm:text-3xl",
											children: displayName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 truncate text-sm text-white/90",
											children: [user.email || "", user.phone ? ` · ${user.phone}` : ""]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative grid grid-cols-2 gap-5 border-t border-white/20 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0",
									children: [user.created_at && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-28",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-white/75",
											children: "Member since"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-display text-lg font-bold",
											children: new Date(String(user.created_at)).toLocaleDateString("en-IN", {
												month: "short",
												year: "numeric"
											})
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-24",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs text-white/75",
											children: "Total orders"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-display text-lg font-bold",
											children: orderCount
										})]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "min-w-0 space-y-5",
							children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid min-h-64 place-items-center rounded-2xl border border-border bg-card",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "size-7 animate-spin text-primary",
									"aria-label": "Loading profile"
								})
							}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-destructive/30 bg-card p-6",
								role: "alert",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-destructive",
									children: error
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "mt-4",
									variant: "outline",
									onClick: () => void reload(),
									children: "Retry"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid items-start gap-5 xl:grid-cols-[1.35fr_.75fr]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mb-5 flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
													className: "inline-flex items-center gap-2 font-display text-xl font-extrabold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5 text-primary" }), " Personal Information"]
												}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "button",
													size: "sm",
													variant: "outline",
													onClick: () => {
														if (profileEditing) setProfileForm({
															first_name: String(user?.first_name || ""),
															last_name: String(user?.last_name || "")
														});
														setProfileEditing((editing) => !editing);
													},
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }),
														" ",
														profileEditing ? "Cancel" : "Edit"
													]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
												onSubmit: saveProfile,
												className: "grid gap-4 sm:grid-cols-2",
												children: [
													[{
														key: "first_name",
														label: "First name"
													}, {
														key: "last_name",
														label: "Last name"
													}].map(({ key, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "space-y-1.5 text-xs font-bold text-foreground",
														children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															required: true,
															readOnly: !profileEditing,
															value: profileForm[key],
															onChange: (event) => setProfileForm((current) => ({
																...current,
																[key]: event.target.value
															})),
															className: "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none read-only:bg-muted/50 focus:border-primary focus:ring-4 focus:ring-primary/10"
														})]
													}, key)),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "space-y-1.5 text-xs font-bold text-foreground",
														children: ["Phone number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															readOnly: true,
															value: String(user?.phone || ""),
															className: "h-11 w-full rounded-xl border border-input bg-muted/60 px-3 text-sm font-normal text-muted-foreground"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "space-y-1.5 text-xs font-bold text-foreground",
														children: ["Email address", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															readOnly: true,
															value: String(user?.email || ""),
															className: "h-11 w-full rounded-xl border border-input bg-muted/60 px-3 text-sm font-normal text-muted-foreground"
														})]
													}),
													profileEditing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "sm:col-span-2",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															type: "submit",
															variant: "brand",
															disabled: savingProfile,
															children: [
																savingProfile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}),
																" ",
																"Save profile"
															]
														})
													})
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mb-4 flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
													className: "inline-flex items-center gap-2 font-display text-xl font-extrabold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-5 text-primary" }), " Saved Addresses"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "button",
													size: "sm",
													variant: "outline",
													onClick: () => {
														setTab("addresses");
														startAddress();
													},
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add new"]
												})]
											}), addresses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-2",
												children: addresses.slice(0, 3).map((address) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-3 rounded-xl border border-border px-3 py-2.5 text-xs",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 shrink-0 text-primary" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "min-w-0 flex-1",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
																className: "mr-2",
																children: address.label || "Address"
															}), [
																address.address_line1,
																address.city,
																address.state,
																address.postal_code
															].filter(Boolean).join(", ")]
														}),
														address.is_default && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700",
															children: "Default"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																setTab("addresses");
																startAddress(address);
															},
															"aria-label": "Edit address",
															className: "rounded-md p-1.5 text-muted-foreground hover:bg-muted",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" })
														})
													]
												}, address.id))
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "rounded-xl border border-dashed border-border p-4 text-xs text-muted-foreground",
												children: "No saved addresses yet. Add one for checkout."
											})]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-5",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "min-h-[280px] rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
													className: "inline-flex items-center gap-2 font-display text-xl font-extrabold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-primary" }), " Account Security"]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setPasswordOpen((open) => !open),
													className: "mt-4 flex w-full items-center justify-between border-b border-border py-3 text-left text-sm font-semibold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-4 text-primary" }), " Change Password"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: `size-4 transition ${passwordOpen ? "rotate-180" : ""}` })]
												}),
												passwordOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "pt-4",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
														onSubmit: savePassword,
														className: "grid gap-4",
														children: [[
															{
																key: "current_password",
																label: "Current password"
															},
															{
																key: "password",
																label: "New password"
															},
															{
																key: "password_confirmation",
																label: "Confirm new password"
															}
														].map(({ key, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															className: "space-y-1.5 text-xs font-bold",
															children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "password",
																required: true,
																minLength: 8,
																autoComplete: "new-password",
																value: passwordForm[key],
																onChange: (event) => setPasswordForm((current) => ({
																	...current,
																	[key]: event.target.value
																})),
																className: "h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
															})]
														}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															type: "submit",
															variant: "outline",
															disabled: savingPassword,
															children: [
																savingPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null,
																" ",
																"Update password"
															]
														}) })]
													})
												})
											]
										})
									})]
								}),
								tab === "orders" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl font-extrabold",
											children: "Order history"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: "Orders returned by your account API."
										})]
									}), orders.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "rounded-xl border border-border p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-start justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-sm font-extrabold",
													children: ["Order ", order.order_number || order.id]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-xs text-muted-foreground",
													children: ["Placed ", dateLabel(order.created_at || order.placed_at)]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${statusClass(order.status)}`,
													children: String(order.status || "pending").replaceAll("_", " ")
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-xs text-muted-foreground",
														children: "Total "
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: "text-sm",
														children: formatINR(Number(order.total ?? order.total_amount ?? order.grand_total ?? 0))
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "ml-3 text-xs text-muted-foreground",
														children: [
															"Payment:",
															" ",
															String(order.payment_status || order.payment_method || "—").replaceAll("_", " ")
														]
													})
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "outline",
														onClick: () => void openOrder(order),
														children: "View order"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
														size: "sm",
														variant: "ghost",
														onClick: () => void downloadInvoice(order),
														"aria-label": "Download invoice",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownToLine, { className: "size-4" })
													})]
												})]
											})]
										}, order.id ?? order.order_number))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
										title: "No orders yet",
										detail: "Orders placed with this account will appear here."
									})]
								}),
								tab === "addresses" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-5 flex flex-wrap items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												className: "font-display text-xl font-extrabold",
												children: "Saved addresses"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 text-xs text-muted-foreground",
												children: "Manage delivery addresses for checkout."
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
												variant: "brand",
												size: "sm",
												onClick: () => startAddress(),
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), " Add address"]
											})]
										}),
										addressFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
											onSubmit: saveAddress,
											className: "mb-5 grid gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:grid-cols-2",
											children: [Object.entries(addressForm).map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: `space-y-1 text-xs font-bold capitalize ${key === "address_line1" || key === "address_line2" ? "sm:col-span-2" : ""}`,
												children: [key.replaceAll("_", " "), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													required: key !== "address_line2",
													value,
													onChange: (event) => setAddressForm((current) => ({
														...current,
														[key]: event.target.value
													})),
													className: "h-10 w-full rounded-lg border border-input bg-card px-3 text-sm font-normal"
												})]
											}, key)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex gap-2 sm:col-span-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
													type: "submit",
													size: "sm",
													disabled: savingAddress,
													children: [savingAddress ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : null, "Save address"]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "sm",
													variant: "ghost",
													onClick: () => {
														setAddressFormOpen(false);
														setEditingAddress(null);
													},
													children: "Cancel"
												})]
											})]
										}),
										addresses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid gap-3 sm:grid-cols-2",
											children: addresses.map((address) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
												className: "rounded-xl border border-border p-4",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: "font-bold",
															children: [
																address.label || "Address",
																" ",
																address.is_default && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary",
																	children: "Default"
																})
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-2 text-sm font-semibold",
															children: address.full_name
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-1 text-xs leading-relaxed text-muted-foreground",
															children: [
																address.address_line1,
																address.address_line2,
																address.city,
																address.state,
																address.postal_code,
																address.country
															].filter(Boolean).join(", ")
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "mt-1 text-xs text-muted-foreground",
															children: address.phone
														})
													] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 shrink-0 text-primary" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "mt-4 flex flex-wrap gap-2 border-t border-border pt-3",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															size: "sm",
															variant: "outline",
															onClick: () => startAddress(address),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3.5" }), " Edit"]
														}),
														!address.is_default && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															size: "sm",
															variant: "ghost",
															onClick: () => void makeDefault(address),
															children: "Set default"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
															size: "sm",
															variant: "ghost",
															className: "text-destructive hover:text-destructive",
															onClick: () => void deleteAddress(address),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" }), " Delete"]
														})
													]
												})]
											}, address.id))
										}) : !addressFormOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
											title: "No saved addresses",
											detail: "Add an address to use it during checkout."
										})
									]
								}),
								tab === "wishlist" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-xl font-extrabold",
											children: "Your wishlist"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: "Saved products returned by your account API."
										})]
									}), wishlist.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: wishlist.map((item) => {
											const product = toStoreProduct(item.product || item);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
												className: "flex gap-3 rounded-xl border border-border p-3",
												children: [
													product.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
														src: product.image,
														alt: product.name,
														className: "size-20 shrink-0 rounded-lg bg-muted object-cover"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex min-w-0 flex-1 flex-col",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "line-clamp-2 text-sm font-bold",
																children: product.name
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "mt-1 text-xs text-muted-foreground",
																children: product.categoryLabel
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "mt-auto pt-2 text-sm font-extrabold",
																children: formatINR(product.price)
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => void removeWishlist(item),
														className: "grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
														"aria-label": `Remove ${product.name} from wishlist`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-4 fill-current" })
													})
												]
											}, item.id ?? product.id);
										})
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
										title: "Your wishlist is empty",
										detail: "Items you save from the catalog will appear here."
									})]
								}),
								tab === "returns" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
											className: "inline-flex items-center gap-2 font-display text-xl font-extrabold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { className: "size-5 text-primary" }), " Returns & Refunds"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: "Request status and refund details returned by the marketplace API."
										})]
									}), returns.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3",
										children: returns.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
											className: "rounded-xl border border-border p-4",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-start justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-sm font-bold",
													children: item.product_name || item.order_item?.product?.name || item.order_number || `Return request ${item.id ?? ""}`
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 text-xs text-muted-foreground",
													children: [
														"Order",
														" ",
														item.order_number || item.order?.order_number || item.order_id || "—",
														" ",
														"· ",
														dateLabel(item.created_at)
													]
												})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${statusClass(item.status)}`,
													children: String(item.status || "pending").replaceAll("_", " ")
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-3 grid gap-2 border-t border-border pt-3 text-xs sm:grid-cols-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold",
													children: "Reason: "
												}), item.reason || item.customer_reason || "—"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold",
													children: "Refund amount: "
												}), item.refund_amount == null ? "—" : formatINR(Number(item.refund_amount))] })]
											})]
										}, item.id ?? `${item.order_id}-${item.created_at}`))
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
										title: "No return requests",
										detail: "Return requests associated with your orders will appear here."
									})]
								})
							] })
						})]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WishlistDrawer, {}),
		expandedOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrderDialog, {
			order: expandedOrder,
			onClose: () => setExpandedOrder(null)
		})
	] });
}
function EmptyState({ title, detail }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-44 place-items-center rounded-xl border border-dashed border-border px-5 py-10 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "mx-auto size-8 text-primary/60" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-3 text-sm font-bold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-xs text-muted-foreground",
				children: detail
			})
		] })
	});
}
function OrderDialog({ order, onClose }) {
	const itemRows = rows({ data: order.items || order.order_items || order.vendor_orders });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-[60] grid place-items-center bg-black/50 p-4",
		role: "presentation",
		onMouseDown: (event) => {
			if (event.target === event.currentTarget) onClose();
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "order-dialog-title",
			className: "max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card p-5 shadow-2xl sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold uppercase tracking-wide text-primary",
							children: "Order details"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							id: "order-dialog-title",
							className: "mt-1 font-display text-2xl font-extrabold",
							children: ["Order ", order.order_number || order.id]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-xs text-muted-foreground",
							children: ["Placed ", dateLabel(order.created_at || order.placed_at)]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						onClick: onClose,
						children: "Close"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid grid-cols-2 gap-3 rounded-xl bg-muted/50 p-4 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] font-bold uppercase text-muted-foreground",
							children: "Order status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "capitalize",
							children: String(order.status || "—").replaceAll("_", " ")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] font-bold uppercase text-muted-foreground",
							children: "Payment status"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "capitalize",
							children: String(order.payment_status || order.payment_method || "—").replaceAll("_", " ")
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] font-bold uppercase text-muted-foreground",
							children: "Total"
						}), formatINR(Number(order.total ?? order.total_amount ?? order.grand_total ?? 0))] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] font-bold uppercase text-muted-foreground",
							children: "Tracking"
						}), order.tracking_number || order.tracking_code || "—"] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-3 mt-5 text-sm font-extrabold",
					children: "Items returned by the API"
				}),
				itemRows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: itemRows.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-between gap-3 rounded-lg border border-border p-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							item.product_name || item.name || item.product?.name || "Order item",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-muted-foreground",
								children: ["× ", item.quantity || 1]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatINR(Number(item.total ?? item.line_total ?? item.price ?? 0)) })]
					}, item.id ?? index))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground",
					children: "The API did not include item details for this order."
				}),
				order.shipping_address && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 rounded-lg border border-border p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-1 font-bold",
						children: "Delivery address"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: [
						order.shipping_address.full_name,
						order.shipping_address.address_line1,
						order.shipping_address.city,
						order.shipping_address.state,
						order.shipping_address.postal_code
					].filter(Boolean).join(", ") })]
				})
			]
		})
	});
}
//#endregion
export { CustomerProfile as component };
