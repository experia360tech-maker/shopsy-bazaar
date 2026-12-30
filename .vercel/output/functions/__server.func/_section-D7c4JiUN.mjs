import { i as __toESM } from "./_runtime.mjs";
import { f as vendorApi, l as publicApi, o as customerApi } from "./_ssr/api-CzpM0E5x.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "./_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./_ssr/button-zOf3hx4V.mjs";
import { t as Route } from "./_section-CiJhxSN_.mjs";
import { B as ClipboardList, S as Package, T as MessageSquare, W as ChartColumn, i as UserRound } from "./_libs/lucide-react.mjs";
import { a as Pager, c as cardClass, d as errorText, f as money, i as Input, l as dataOf, m as useLiveData, n as EmptyBlock, o as PortalFrame, p as rowsOf, r as ErrorBlock, s as StatusBadge, t as DataTable, u as dateLabel } from "./_ssr/shared-KmG9uyZT.mjs";
import { a as CartesianGrid, i as Area, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as AreaChart } from "./_libs/recharts+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_section-D7c4JiUN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		id: "dashboard",
		label: "Dashboard",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-4" })
	},
	{
		id: "products",
		label: "Products",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "size-4" })
	},
	{
		id: "orders",
		label: "Orders",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4" })
	},
	{
		id: "reviews",
		label: "Reviews",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-4" })
	},
	{
		id: "profile",
		label: "Profile",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" })
	}
];
var ctl = "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";
var grid = "grid gap-4 sm:grid-cols-2";
var labelClass = "grid gap-1.5 text-sm font-semibold";
function Field({ label, children, required = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: labelClass,
		children: [
			label,
			required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: "text-primary",
				children: "*"
			}),
			children
		]
	});
}
function Card({ title, actions, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `${cardClass} space-y-4`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-extrabold",
				children: title
			}), actions]
		}), children]
	});
}
function ActionError({ message }) {
	return message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		className: "rounded-lg bg-destructive/5 p-3 text-sm text-destructive",
		children: message
	}) : null;
}
function useAction() {
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const run = async (fn) => {
		setBusy(true);
		setError("");
		try {
			return await fn();
		} catch (e) {
			setError(errorText(e));
			return;
		} finally {
			setBusy(false);
		}
	};
	return {
		busy,
		error,
		run,
		setError
	};
}
var unwrap = (value) => dataOf(value);
var idOf = (value) => Number(value.id);
function SearchBox({ search, setSearch, submit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "flex gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"aria-label": "Search vendor records",
			placeholder: "Search",
			value: search,
			onChange: (e) => setSearch(e.target.value)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			children: "Search"
		})]
	});
}
function ResourceState({ loading, error, retry, empty = false, children }) {
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "h-28 animate-pulse rounded-xl bg-muted",
		role: "status",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Loading API records…"
		})
	});
	if (error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
		message: error,
		retry
	});
	if (empty) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, {});
	return children;
}
function VendorPortal({ section }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalFrame, {
		panel: "vendor",
		section,
		nav: NAV,
		children: section === "dashboard" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VendorDashboard, {}) : section === "products" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Products, {}) : section === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orders, {}) : section === "reviews" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviews, {}) : section === "profile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VendorProfile, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "This vendor section is not available." })
	});
}
function VendorDashboard() {
	const [range, setRange] = (0, import_react.useState)("30d");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const params = range === "custom" ? {
		range,
		from,
		to
	} : { range };
	const resource = useLiveData(() => range === "custom" && (!from || !to) ? Promise.resolve(null) : vendorApi.dashboard(params), [
		range,
		from,
		to
	]);
	const data = resource.data ? unwrap(resource.data) : null;
	const orderStatus = data?.order_status && typeof data.order_status === "object" ? data.order_status : {};
	const count = (key) => orderStatus[key] === void 0 && orderStatus[key.toUpperCase()] === void 0 ? void 0 : Number(orderStatus[key] ?? orderStatus[key.toUpperCase()]);
	const metrics = [
		{
			label: "Total orders",
			value: data?.total_orders ?? (Object.keys(orderStatus).length ? Object.values(orderStatus).reduce((sum, value) => sum + Number(value || 0), 0) : void 0)
		},
		{
			label: "Pending orders",
			value: data?.pending_orders ?? count("pending")
		},
		{
			label: "Delivered orders",
			value: data?.delivered_orders ?? count("delivered")
		},
		{
			label: "Delivered subtotal",
			value: data?.delivered_subtotal,
			money: true
		},
		{
			label: "Customer refunds",
			value: data?.customer_refunds,
			money: true
		},
		{
			label: "Active products",
			value: data?.active_products
		},
		{
			label: "Low stock products",
			value: Array.isArray(data?.low_stock) ? data.low_stock.length : data?.low_stock
		}
	];
	const chart = (Array.isArray(data?.daily_subtotals) ? data.daily_subtotals : Object.entries(data?.daily_subtotals || {}).map(([date, value]) => ({
		date,
		value
	}))).map((row) => ({
		date: String(row.date || row.label || ""),
		value: Number(row.subtotal ?? row.amount ?? row.value ?? 0)
	}));
	const topProducts = Array.isArray(data?.top_products) ? data.top_products : [];
	const lowStockRows = Array.isArray(data?.low_stock) ? data.low_stock : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Store overview",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Date range",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: ctl,
							value: range,
							onChange: (e) => setRange(e.target.value),
							children: [
								"today",
								"yesterday",
								"7d",
								"30d",
								"90d",
								"this_month",
								"last_month",
								"this_year",
								"custom"
							].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))
						})
					}), range === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "From",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: from,
							onChange: (e) => setFrom(e.target.value)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "To",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: to,
							onChange: (e) => setTo(e.target.value)
						})
					})] })]
				}),
				children: resource.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
					children: [
						0,
						1,
						2,
						3
					].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-xl bg-muted" }, x))
				}) : resource.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
					message: resource.error,
					retry: resource.reload
				}) : range === "custom" && (!from || !to) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Choose both dates to load this range."
				}) : data ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
					children: metrics.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-background p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold text-muted-foreground",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-2xl font-extrabold",
							children: item.value === void 0 || item.value === null ? "—" : item.money ? money(item.value, data.currency || "INR") : Number(item.value).toLocaleString("en-IN")
						})]
					}, item.label))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Sales values are API subtotals; they are not payout or settlement amounts."
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "No dashboard values were returned by the API." })
			}),
			!resource.loading && !resource.error && chart.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Daily sales",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-72",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: chart,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
									id: "vendor-sales",
									x1: "0",
									y1: "0",
									x2: "0",
									y2: "1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "0%",
										stopColor: "hsl(var(--primary))",
										stopOpacity: .28
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
										offset: "100%",
										stopColor: "hsl(var(--primary))",
										stopOpacity: 0
									})]
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "hsl(var(--border))"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, { dataKey: "date" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (v) => money(v, String(data?.currency || "INR")) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "value",
									stroke: "hsl(var(--primary))",
									fill: "url(#vendor-sales)"
								})
							]
						})
					})
				})
			}),
			!resource.loading && !resource.error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Order status overview",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-4",
					children: Object.entries(orderStatus).length ? Object.entries(orderStatus).map(([status, count]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between rounded-xl border border-border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: Number(count).toLocaleString("en-IN") })]
					}, status)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "No order status counts returned." })
				})
			}),
			!resource.loading && !resource.error && (topProducts.length > 0 || lowStockRows.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 xl:grid-cols-2",
				children: [topProducts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Top products",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: topProducts,
						columns: [
							{
								key: "name",
								label: "Product",
								render: (row) => row.name || row.product_name || row.product?.name || "—"
							},
							{
								key: "units",
								label: "Units",
								render: (row) => row.units ?? row.quantity ?? row.sold ?? "—"
							},
							{
								key: "subtotal",
								label: "Subtotal",
								render: (row) => row.subtotal == null ? "—" : money(row.subtotal, String(data?.currency || "INR"))
							}
						]
					})
				}), lowStockRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Low stock products",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows: lowStockRows,
						columns: [
							{
								key: "name",
								label: "Product",
								render: (row) => row.name || row.product_name || row.product?.name || "—"
							},
							{
								key: "sku",
								label: "SKU"
							},
							{
								key: "stock",
								label: "Available stock",
								render: (row) => row.stock ?? row.quantity ?? "—"
							}
						]
					})
				})]
			})
		]
	});
}
var blankProduct = {
	name: "",
	description: "",
	category_id: "",
	sku: "",
	price: "",
	compare_at_price: "",
	stock: "",
	is_active: true,
	variant_group: "",
	variant_size: "",
	variant_color: ""
};
function Products() {
	const [status, setStatus] = (0, import_react.useState)("");
	const [resource, setResourceParams] = (0, import_react.useState)(0);
	const [page, setPage] = (0, import_react.useState)(1);
	const [search, setSearch] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const list = useLiveData(() => vendorApi.products({
		status,
		search: query,
		page,
		per_page: 20
	}), [
		status,
		query,
		page,
		resource
	]);
	const rows = rowsOf(list.data);
	const categories = useLiveData(() => publicApi.categories(), []);
	const categoryRows = rowsOf(categories.data).flatMap((row) => [row, ...Array.isArray(row.children) ? row.children : []]);
	const [edit, setEdit] = (0, import_react.useState)(null);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const action = useAction();
	const [detailId, setDetailId] = (0, import_react.useState)(null);
	const detail = useLiveData(() => detailId ? vendorApi.product(detailId) : Promise.resolve(null), [detailId]);
	const startEdit = async (row) => {
		if (!row) {
			setEditingId(null);
			setEdit({ ...blankProduct });
			return;
		}
		const full = await action.run(() => vendorApi.product(idOf(row)));
		if (full !== void 0) {
			setEditingId(idOf(row));
			setEdit({
				...blankProduct,
				...unwrap(full)
			});
		}
	};
	const save = async (e) => {
		e.preventDefault();
		if (!edit) return;
		const payload = {
			name: String(edit.name || "").trim(),
			description: String(edit.description || "").trim(),
			category_id: Number(edit.category_id),
			sku: String(edit.sku || "").trim(),
			price: Number(edit.price),
			compare_at_price: edit.compare_at_price ? Number(edit.compare_at_price) : null,
			stock: Number(edit.stock),
			is_active: Boolean(edit.is_active),
			variant_group: edit.variant_group || null,
			variant_size: edit.variant_size || null,
			variant_color: edit.variant_color || null
		};
		if (await action.run(() => editingId ? vendorApi.updateProduct(editingId, payload) : vendorApi.createProduct(payload)) !== void 0) {
			setEdit(null);
			setEditingId(null);
			setResourceParams((x) => x + 1);
		}
	};
	const deleteProduct = async (row) => {
		if (!window.confirm(`Delete product ${row.name || ""}?`)) return;
		if (await action.run(() => vendorApi.deleteProduct(idOf(row))) !== void 0) setResourceParams((x) => x + 1);
	};
	const upload = async (product, files) => {
		if (!files?.length) return;
		const selected = Array.from(files);
		if (selected.length > 5) {
			action.setError("Upload no more than five images at once.");
			return;
		}
		if ((Array.isArray(product.images) ? product.images.length : 0) + selected.length > 8) {
			action.setError("A product can have at most eight saved images.");
			return;
		}
		for (const file of selected) {
			if (![
				"image/jpeg",
				"image/png",
				"image/webp"
			].includes(file.type) || file.size > 2097152) {
				action.setError(`${file.name}: choose JPG, PNG or WebP up to 2 MB.`);
				return;
			}
			if (!await checkImageDimensions(file)) {
				action.setError(`${file.name}: image must be at most 12 megapixels and 10,000 pixels on either side.`);
				return;
			}
		}
		if (await action.run(() => vendorApi.uploadImages(idOf(product), selected)) !== void 0) {
			setDetailId(idOf(product));
			detail.reload();
			setResourceParams((x) => x + 1);
		}
	};
	const removeImage = async (product, image) => {
		if (!window.confirm("Remove this image from the product gallery?")) return;
		if (await action.run(() => vendorApi.deleteImage(idOf(product), idOf(image))) !== void 0) {
			detail.reload();
			setResourceParams((x) => x + 1);
		}
	};
	const setPrimary = async (product, image) => {
		if (await action.run(() => vendorApi.setPrimaryImage(idOf(product), idOf(image))) !== void 0) {
			detail.reload();
			setResourceParams((x) => x + 1);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				title: "Products",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-end gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: ctl,
								value: status,
								onChange: (e) => {
									setStatus(e.target.value);
									setPage(1);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All"
								}), [
									"pending",
									"approved",
									"rejected",
									"active",
									"inactive"
								].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
							search,
							setSearch,
							submit: (e) => {
								e.preventDefault();
								setQuery(search.trim());
								setPage(1);
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void startEdit(),
							children: "Add product"
						})
					]
				}),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
					list.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-xl bg-muted" }) : list.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
						message: list.error,
						retry: list.reload
					}) : rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "name",
								label: "Product",
								render: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: p.name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["SKU ", p.sku || "—"]
									})
								] })
							},
							{
								key: "price",
								label: "Price",
								render: (p) => money(p.price)
							},
							{
								key: "stock",
								label: "Stock"
							},
							{
								key: "status",
								label: "Status",
								render: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: p.status || (p.is_active ? "active" : "inactive") })
							},
							{
								key: "actions",
								label: "Actions",
								render: (p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setDetailId(idOf(p)),
											children: "Images"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => void startEdit(p),
											children: "Edit"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "destructive",
											onClick: () => void deleteProduct(p),
											children: "Delete"
										})
									]
								})
							}
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, {}),
					!list.loading && !list.error && list.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
						value: list.data,
						onPage: setPage
					})
				]
			}),
			edit && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				title: editingId ? "Edit product" : "Create product",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: save,
					className: `${grid} max-w-4xl`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Product name",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								value: edit.name || "",
								onChange: (e) => setEdit({
									...edit,
									name: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
							label: "Category",
							required: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								required: true,
								className: ctl,
								value: edit.category_id || "",
								onChange: (e) => setEdit({
									...edit,
									category_id: e.target.value
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "Select a live category"
								}), categoryRows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: row.id,
									children: row.name
								}, row.id))]
							}), categories.error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs text-destructive",
								children: ["Could not load categories: ", categories.error]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "SKU",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								value: edit.sku || "",
								onChange: (e) => setEdit({
									...edit,
									sku: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Price",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								type: "number",
								min: "0",
								step: "0.01",
								value: edit.price || "",
								onChange: (e) => setEdit({
									...edit,
									price: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Compare-at price",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								type: "number",
								min: "0",
								step: "0.01",
								value: edit.compare_at_price ?? "",
								onChange: (e) => setEdit({
									...edit,
									compare_at_price: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Stock quantity",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								type: "number",
								min: "0",
								step: "1",
								value: edit.stock ?? "",
								onChange: (e) => setEdit({
									...edit,
									stock: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Description",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: `${ctl} h-28 py-2`,
								value: edit.description || "",
								onChange: (e) => setEdit({
									...edit,
									description: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Variant group",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.variant_group || "",
								onChange: (e) => setEdit({
									...edit,
									variant_group: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Variant size",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.variant_size || "",
								onChange: (e) => setEdit({
									...edit,
									variant_size: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Variant color",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: edit.variant_color || "",
								onChange: (e) => setEdit({
									...edit,
									variant_color: e.target.value
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 self-end pb-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: Boolean(edit.is_active),
								onChange: (e) => setEdit({
									...edit,
									is_active: e.target.checked
								})
							}), "Active"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2 sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: action.busy || categories.loading || !!categories.error,
								children: "Save product"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "outline",
								onClick: () => setEdit(null),
								children: "Cancel"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted-foreground",
					children: "Each size/color option is a separate product ID. Use the same variant group for related options. New listings remain subject to backend approval."
				})]
			}),
			detailId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Product image gallery",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => setDetailId(null),
					children: "Close"
				}),
				children: detail.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 animate-pulse rounded-xl bg-muted" }) : detail.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
					message: detail.error,
					retry: detail.reload
				}) : detail.data && (() => {
					const p = unwrap(detail.data);
					const images = Array.isArray(p.images) ? p.images : [];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
								children: images.map((image) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
									className: "rounded-xl border border-border p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: image.url,
										alt: `${p.name || "Product"} image`,
										className: "aspect-square w-full rounded-lg object-cover"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
										className: "mt-2 flex flex-wrap gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: image.is_primary ? "primary" : "gallery" }),
											!image.is_primary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "outline",
												onClick: () => void setPrimary(p, image),
												children: "Set primary"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												size: "sm",
												variant: "destructive",
												onClick: () => void removeImage(p, image),
												children: "Remove"
											})
										]
									})]
								}, image.id))
							}),
							images.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "No images returned for this product." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Upload images (JPG, PNG or WebP; max 2 MB each)",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "file",
									accept: "image/jpeg,image/png,image/webp",
									multiple: true,
									onChange: (e) => void upload(p, e.target.files)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "The backend allows up to eight saved images per product. Existing records and upload responses determine current gallery state."
							})
						]
					});
				})()
			})
		]
	});
}
async function checkImageDimensions(file) {
	return await new Promise((resolve) => {
		const url = URL.createObjectURL(file);
		const image = new Image();
		image.onload = () => {
			URL.revokeObjectURL(url);
			resolve(image.width * image.height <= 12e6 && image.width <= 1e4 && image.height <= 1e4);
		};
		image.onerror = () => {
			URL.revokeObjectURL(url);
			resolve(false);
		};
		image.src = url;
	});
}
function Orders() {
	const [status, setStatus] = (0, import_react.useState)("");
	const [page, setPage] = (0, import_react.useState)(1);
	const [query, setQuery] = (0, import_react.useState)("");
	const [search, setSearch] = (0, import_react.useState)("");
	const [refresh, setRefresh] = (0, import_react.useState)(0);
	const list = useLiveData(() => vendorApi.orders({
		status,
		search: query,
		page,
		per_page: 20
	}), [
		status,
		query,
		page,
		refresh
	]);
	const counts = useLiveData(() => vendorApi.orderCounts(), [refresh]);
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detail = useLiveData(() => selected ? vendorApi.order(selected) : Promise.resolve(null), [selected, refresh]);
	const [action, setAction] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const rows = rowsOf(list.data);
	const order = detail.data ? unwrap(detail.data) : null;
	const update = async (next) => {
		if (!selected) return;
		const body = { status: next };
		if (next === "shipped") {
			const carrier = window.prompt("Carrier name");
			if (!carrier?.trim()) return;
			const tracking = window.prompt("Tracking number");
			if (!tracking?.trim()) return;
			body.carrier = carrier.trim();
			body.tracking_number = tracking.trim();
		}
		if (next === "cancelled") {
			const reason = window.prompt("Cancellation reason");
			if (!reason?.trim()) return;
			body.reason = reason.trim();
		}
		setAction(true);
		setError("");
		try {
			await vendorApi.updateOrder(selected, body);
			setRefresh((v) => v + 1);
		} catch (cause) {
			setError(errorText(cause));
		} finally {
			setAction(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Assigned orders",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Fulfillment",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: ctl,
						value: status,
						onChange: (e) => {
							setStatus(e.target.value);
							setPage(1);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All statuses"
						}), [
							"pending",
							"confirmed",
							"shipped",
							"delivered",
							"cancelled"
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
					search,
					setSearch,
					submit: (e) => {
						e.preventDefault();
						setQuery(search.trim());
						setPage(1);
					}
				})]
			}),
			children: [
				counts.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 animate-pulse rounded-xl bg-muted" }) : counts.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
					message: counts.error,
					retry: counts.reload
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-2 sm:grid-cols-3 lg:grid-cols-6",
					children: Object.entries(unwrap(counts.data || {})).map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs capitalize text-muted-foreground",
							children: key.replaceAll("_", " ")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-xl font-extrabold",
							children: String(value)
						})]
					}, key))
				}),
				list.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-xl bg-muted" }) : list.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
					message: list.error,
					retry: list.reload
				}) : rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows,
					columns: [
						{
							key: "order_number",
							label: "Order",
							render: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "link",
								className: "h-auto p-0",
								onClick: () => setSelected(idOf(o)),
								children: o.order_number || `#${o.id}`
							})
						},
						{
							key: "created_at",
							label: "Placed",
							render: (o) => dateLabel(o.created_at)
						},
						{
							key: "customer",
							label: "Customer",
							render: (o) => o.customer?.full_name || o.order?.customer?.full_name || "—"
						},
						{
							key: "status",
							label: "Status",
							render: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: o.status })
						},
						{
							key: "total",
							label: "Vendor order total",
							render: (o) => money(o.subtotal ?? o.total)
						}
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, {}),
				!list.loading && !list.error && list.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: list.data,
					onPage: setPage
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: error })
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: `Order ${order?.order_number || `#${selected}`}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setSelected(null),
				children: "Close"
			}),
			children: detail.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 animate-pulse rounded-xl bg-muted" }) : detail.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
				message: detail.error,
				retry: detail.reload
			}) : order && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2",
						children: [
							["Status", order.status],
							["Customer", order.customer?.full_name || order.order?.customer?.full_name],
							["Phone", order.customer?.phone || order.order?.ship_phone],
							["Delivery address", [
								order.order?.ship_address_line1,
								order.order?.ship_city,
								order.order?.ship_state,
								order.order?.ship_postal_code
							].filter(Boolean).join(", ")],
							["Carrier", order.carrier],
							["Tracking number", order.tracking_number]
						].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-lg bg-muted/40 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold capitalize text-muted-foreground",
								children: k
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 text-sm",
								children: String(v ?? "—")
							})]
						}, String(k)))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-bold",
						children: "Items assigned to your store"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "list-disc space-y-1 pl-5 text-sm",
						children: (order.items || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							item.product?.name || item.name,
							" × ",
							item.quantity,
							" ·",
							" ",
							money(item.total ?? item.price)
						] }, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-2",
						children: (Array.isArray(order.allowed_next_statuses) ? order.allowed_next_statuses : []).map((next) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							disabled: action,
							variant: next === "cancelled" ? "destructive" : "outline",
							onClick: () => void update(next),
							children: ["Set ", next.replaceAll("_", " ")]
						}, next))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Only statuses returned in allowed_next_statuses are offered. Shipment updates require carrier and tracking number."
					})
				]
			})
		})]
	});
}
function Reviews() {
	const [page, setPage] = (0, import_react.useState)(1);
	const [refresh, setRefresh] = (0, import_react.useState)(0);
	const resource = useLiveData(() => vendorApi.reviews({
		page,
		per_page: 20
	}), [page, refresh]);
	const rows = rowsOf(resource.data);
	const [action, setAction] = (0, import_react.useState)(null);
	const [reply, setReply] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const start = (row) => {
		setAction(idOf(row));
		setReply(String(row.reply?.reply ?? row.reply ?? ""));
		setError("");
	};
	const save = async (e) => {
		e.preventDefault();
		if (action === null) return;
		setBusy(true);
		setError("");
		try {
			await vendorApi.replyReview(action, reply.trim());
			setAction(null);
			setRefresh((v) => v + 1);
		} catch (cause) {
			setError(errorText(cause));
		} finally {
			setBusy(false);
		}
	};
	const remove = async (id) => {
		if (!window.confirm("Delete your reply?")) return;
		setBusy(true);
		setError("");
		try {
			await vendorApi.removeReply(id);
			setRefresh((v) => v + 1);
		} catch (cause) {
			setError(errorText(cause));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Product reviews",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: error }),
				resource.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-xl bg-muted" }) : resource.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
					message: resource.error,
					retry: resource.reload
				}) : rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows,
					columns: [
						{
							key: "product",
							label: "Product",
							render: (r) => r.product?.name || r.product_name || "—"
						},
						{
							key: "customer",
							label: "Customer",
							render: (r) => r.customer?.full_name || r.user?.full_name || "—"
						},
						{
							key: "rating",
							label: "Rating",
							render: (r) => `${r.rating ?? "—"} / 5`
						},
						{
							key: "comment",
							label: "Comment",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-sm whitespace-pre-wrap",
								children: r.comment || r.body || "—"
							})
						},
						{
							key: "reply",
							label: "Your reply",
							render: (r) => r.reply?.reply || r.reply || "—"
						},
						{
							key: "actions",
							label: "Actions",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => start(r),
									children: r.reply ? "Edit reply" : "Reply"
								}), r.reply && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "destructive",
									onClick: () => void remove(idOf(r)),
									children: "Remove reply"
								})]
							})
						}
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, {}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: setPage
				})
			]
		}), action !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Write a vendor reply",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Reply (max 1,000 characters)",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							required: true,
							maxLength: 1e3,
							className: `${ctl} h-28 py-2`,
							value: reply,
							onChange: (e) => setReply(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "The reply is saved through the vendor API and will be displayed only where the backend exposes it."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy || !reply.trim(),
							children: "Save reply"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setAction(null),
							children: "Cancel"
						})]
					})
				]
			})
		})]
	});
}
function VendorProfile() {
	const resource = useLiveData(() => import("./_ssr/api-CzpM0E5x.mjs").then((n) => n.r).then((n) => n.r).then(({ authApi }) => authApi.me()), []);
	const user = resource.data ? unwrap(resource.data) : null;
	const profile = user?.vendor_profile || {};
	const [values, setValues] = (0, import_react.useState)({});
	const [address, setAddress] = (0, import_react.useState)({});
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmation, setConfirmation] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const fullName = String(user?.full_name || user?.name || "").trim().split(/\s+/);
	const data = {
		...profile,
		...user,
		first_name: user?.first_name || fullName[0] || "",
		last_name: user?.last_name || fullName.slice(1).join(" "),
		...values
	};
	const save = async (e) => {
		e.preventDefault();
		setBusy(true);
		setError("");
		setMessage("");
		try {
			await customerApi.profile({
				first_name: data.first_name,
				last_name: data.last_name
			});
			setMessage("Profile update saved by the API.");
			resource.reload();
		} catch (cause) {
			setError(errorText(cause));
		} finally {
			setBusy(false);
		}
	};
	const change = (key, value) => setValues((old) => ({
		...old,
		[key]: value
	}));
	const changePassword = async (e) => {
		e.preventDefault();
		if (password !== confirmation) {
			setError("Passwords do not match.");
			return;
		}
		setBusy(true);
		setError("");
		setMessage("");
		try {
			await customerApi.changePassword({
				current_password: address.current_password,
				password,
				password_confirmation: confirmation
			});
			setMessage("Password changed.");
			setPassword("");
			setConfirmation("");
		} catch (cause) {
			setError(errorText(cause));
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Vendor profile",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
				loading: resource.loading,
				error: resource.error,
				retry: resource.reload,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: save,
					className: `${grid} max-w-4xl`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "First name",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								value: data.first_name || "",
								onChange: (e) => change("first_name", e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Last name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: data.last_name || "",
								onChange: (e) => change("last_name", e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.email || ""
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Phone",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.phone || ""
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Business name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.business_name || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Business phone",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.business_phone || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Tax number",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.tax_number || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Address",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.address_line || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "City",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.city || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "State",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.state || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Postal code",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: data.postal_code || "—"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Account status",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "pt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: profile.status || "unknown" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: error }),
						message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							children: "Save permitted profile fields"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground sm:col-span-2",
							children: "The documented profile endpoint permits personal first and last name edits. Business fields are displayed from the API and remain read-only."
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Change password",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: changePassword,
				className: `${grid} max-w-3xl`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Current password",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							required: true,
							value: address.current_password || "",
							onChange: (e) => setAddress({
								...address,
								current_password: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "New password",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							required: true,
							minLength: 8,
							value: password,
							onChange: (e) => setPassword(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Confirm password",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							required: true,
							minLength: 8,
							value: confirmation,
							onChange: (e) => setConfirmation(e.target.value)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: error }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						disabled: busy,
						children: "Change password"
					})
				]
			})
		})]
	});
}
function VendorSection() {
	const { section } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VendorPortal, { section });
}
//#endregion
export { VendorSection as component };
