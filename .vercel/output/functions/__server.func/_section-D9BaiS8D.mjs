import { i as __toESM } from "./_runtime.mjs";
import { i as authApi, o as customerApi, t as adminApi } from "./_ssr/api-CzpM0E5x.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "./_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./_ssr/button-zOf3hx4V.mjs";
import { B as ClipboardList, C as PackageCheck, I as Gauge, L as FolderTree, T as MessageSquare, W as ChartColumn, _ as Settings, c as TicketPercent, i as UserRound, m as ShoppingCart, r as Users, u as Store } from "./_libs/lucide-react.mjs";
import { a as Pager, c as cardClass, d as errorText, f as money, i as Input, l as dataOf, m as useLiveData, n as EmptyBlock, o as PortalFrame, p as rowsOf, r as ErrorBlock, s as StatusBadge, t as DataTable, u as dateLabel } from "./_ssr/shared-KmG9uyZT.mjs";
import { a as CartesianGrid, i as Area, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as AreaChart } from "./_libs/recharts+[...].mjs";
import { t as Route } from "./_section-DWp-bcMd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_section-D9BaiS8D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var NAV = [
	{
		id: "dashboard",
		label: "Dashboard",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, { className: "size-4" })
	},
	{
		id: "vendors",
		label: "Vendors",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-4" })
	},
	{
		id: "products",
		label: "Products",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-4" })
	},
	{
		id: "categories",
		label: "Categories",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderTree, { className: "size-4" })
	},
	{
		id: "coupons",
		label: "Coupons",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TicketPercent, { className: "size-4" })
	},
	{
		id: "customers",
		label: "Customers",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" })
	},
	{
		id: "orders",
		label: "Orders",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-4" })
	},
	{
		id: "returns",
		label: "Returns & refunds",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "size-4" })
	},
	{
		id: "reviews",
		label: "Reviews",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "size-4" })
	},
	{
		id: "reports",
		label: "Reports",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-4" })
	},
	{
		id: "settings",
		label: "Settings",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, { className: "size-4" })
	},
	{
		id: "profile",
		label: "Profile",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" })
	}
];
var ctl = "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";
var labelClass = "grid gap-1.5 text-sm font-semibold";
var formGrid = "grid gap-4 sm:grid-cols-2";
var unwrap = (x) => dataOf(x);
var idOf = (x) => Number(x.id);
function ActionError({ message }) {
	return message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		className: "rounded-lg bg-destructive/5 p-3 text-sm text-destructive",
		children: message
	}) : null;
}
function Field({ label, children, required = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: labelClass,
		children: [
			label,
			required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: " required"
			}),
			required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				"aria-hidden": true,
				className: "text-primary",
				children: "*"
			}),
			children
		]
	});
}
function SectionCard({ title, actions, children }) {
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
function useAction() {
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const run = async (operation) => {
		setBusy(true);
		setError("");
		try {
			return await operation();
		} catch (cause) {
			setError(errorText(cause));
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
function usePaged(page, params = {}) {
	return {
		page,
		query: {
			...params,
			page,
			per_page: 20
		}
	};
}
function usePagedResource(loader, params) {
	const [page, setPage] = (0, import_react.useState)(1);
	const [search, setSearch] = (0, import_react.useState)("");
	const [query, setQuery] = (0, import_react.useState)("");
	const p = usePaged(page, {
		...params,
		search: query
	});
	const resource = useLiveData(() => loader(p.query), [
		page,
		query,
		...Object.values(params)
	]);
	const submitSearch = (event) => {
		event.preventDefault();
		setQuery(search.trim());
		setPage(1);
	};
	return {
		...resource,
		page,
		setPage,
		search,
		setSearch,
		submitSearch,
		response: resource.data
	};
}
function SearchBox({ search, setSearch, submit }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "flex gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			"aria-label": "Search records",
			placeholder: "Search",
			value: search,
			onChange: (event) => setSearch(event.target.value)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			children: "Search"
		})]
	});
}
function ResourceState({ loading, error, retry, empty, children }) {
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
function AdminPortal({ section }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalFrame, {
		panel: "admin",
		section,
		nav: NAV,
		children: section === "dashboard" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {}) : section === "vendors" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Vendors, {}) : section === "products" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Products, {}) : section === "categories" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Categories, {}) : section === "coupons" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coupons, {}) : section === "customers" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Customers, {}) : section === "orders" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Orders, {}) : section === "returns" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Returns, {}) : section === "reviews" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reviews, {}) : section === "reports" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reports, {}) : section === "settings" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsPanel, {}) : section === "profile" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfilePanel, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "That admin section is not available." })
	});
}
function DateRange({ value, setValue, from, setFrom, to, setTo }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-end gap-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "Date range",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				className: ctl,
				value,
				onChange: (event) => setValue(event.target.value),
				children: [
					"today",
					"yesterday",
					"7d",
					"30d",
					"90d",
					"custom"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: item,
					children: item.replaceAll("_", " ")
				}, item))
			})
		}), value === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "From",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: ctl,
					type: "date",
					value: from,
					onChange: (e) => setFrom(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "To",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: ctl,
					type: "date",
					value: to,
					onChange: (e) => setTo(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: "Up to 366 days."
			})
		] })]
	});
}
function flattenMetrics(source, prefix = "") {
	const result = [];
	if (!source || typeof source !== "object") return result;
	for (const [key, value] of Object.entries(source)) {
		if (value == null) continue;
		if (typeof value === "number" || typeof value === "string" && value.trim() && Number.isFinite(Number(value)) && !/id$/i.test(key)) result.push({
			key: `${prefix}${key}`,
			label: key.replaceAll("_", " "),
			value
		});
		else if (value && typeof value === "object" && !Array.isArray(value) && prefix === "") result.push(...flattenMetrics(value, `${key} · `));
	}
	return result;
}
function AdminDashboard() {
	const [range, setRange] = (0, import_react.useState)("7d");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const params = range === "custom" ? {
		range,
		from,
		to
	} : { range };
	const resource = useLiveData(() => range === "custom" && (!from || !to) ? Promise.resolve(null) : adminApi.dashboard(params), [
		range,
		from,
		to
	]);
	const data = resource.data ? unwrap(resource.data) : null;
	const metrics = data ? flattenMetrics(data) : [];
	const trend = data?.daily_sales ?? data?.sales_over_time ?? data?.sales_trend ?? data?.chart_data ?? [];
	const chartRows = Array.isArray(trend) ? trend.map((row) => ({
		date: String(row.date ?? row.label ?? ""),
		value: Number(row.revenue ?? row.sales ?? row.subtotal ?? row.value ?? 0)
	})) : [];
	const activity = data?.recent_activity ?? data?.activity ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Marketplace overview",
				actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateRange, {
					value: range,
					setValue: setRange,
					from,
					setFrom,
					to,
					setTo
				}),
				children: resource.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
					children: Array.from({ length: 4 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-28 animate-pulse rounded-xl bg-muted" }, i))
				}) : resource.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
					message: resource.error,
					retry: resource.reload
				}) : range === "custom" && (!from || !to) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Choose both dates to load this range."
				}) : metrics.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
					children: metrics.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-border bg-background p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold capitalize text-muted-foreground",
							children: item.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 text-2xl font-extrabold",
							children: /amount|revenue|sales|subtotal|refund/i.test(item.label) ? money(item.value, String(data.currency || "INR")) : Number(item.value).toLocaleString("en-IN")
						})]
					}, item.key))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "No dashboard metrics were returned by the API." })
			}),
			!resource.loading && !resource.error && chartRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Sales analytics",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-72",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
							data: chartRows,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
									id: "shopsy-sales",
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => money(value, String(data.currency || "INR")) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
									type: "monotone",
									dataKey: "value",
									stroke: "hsl(var(--primary))",
									fill: "url(#shopsy-sales)"
								})
							]
						})
					})
				})
			}),
			!resource.loading && !resource.error && Array.isArray(activity) && activity.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
				title: "Recent activity",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
					rows: activity,
					columns: Object.keys(activity[0]).filter((key) => typeof activity[0][key] !== "object" || activity[0][key] === null).map((key) => ({
						key,
						label: key.replaceAll("_", " "),
						render: (row) => key.endsWith("_at") ? dateLabel(row[key]) : String(row[key] ?? "—")
					}))
				})
			})
		]
	});
}
function Vendors() {
	const [status, setStatus] = (0, import_react.useState)("pending");
	const resource = usePagedResource((params) => adminApi.vendors(params), { status });
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detail = useLiveData(() => selected ? adminApi.vendor(selected) : Promise.resolve(null), [selected]);
	const [reason, setReason] = (0, import_react.useState)("");
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const action = useAction();
	const decide = async (approve) => {
		if (!selected) return;
		if (await action.run(() => approve ? adminApi.approveVendor(selected) : adminApi.rejectVendor(selected, reason.trim())) !== void 0) {
			setRejecting(false);
			setReason("");
			resource.reload();
			detail.reload();
		}
	};
	const rows = rowsOf(resource.data);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Vendor applications",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Application status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: ctl,
						value: status,
						onChange: (e) => {
							setStatus(e.target.value);
							resource.setPage(1);
						},
						children: [
							"pending",
							"approved",
							"rejected"
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
					search: resource.search,
					setSearch: resource.setSearch,
					submit: resource.submitSearch
				})]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "business_name",
								label: "Business"
							},
							{
								key: "user",
								label: "Contact",
								render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									row.user?.full_name || row.full_name || "—",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: row.user?.email || row.email || "—"
									})
								] })
							},
							{
								key: "city",
								label: "Location",
								render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									row.city || "—",
									", ",
									row.state || "—"
								] })
							},
							{
								key: "status",
								label: "Status",
								render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: row.status })
							},
							{
								key: "id",
								label: "Actions",
								render: (row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setSelected(idOf(row)),
									children: "Details / review"
								})
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Vendor application details",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => {
					setSelected(null);
					setRejecting(false);
				},
				children: "Close"
			}),
			children: detail.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 animate-pulse rounded-xl bg-muted" }) : detail.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
				message: detail.error,
				retry: detail.reload
			}) : detail.data && (() => {
				const v = unwrap(detail.data);
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [
								["Business name", v.business_name],
								["Contact", v.user?.full_name || v.full_name],
								["Email", v.user?.email || v.email],
								["Business phone", v.business_phone || v.phone],
								["Tax number", v.tax_number],
								["Address", [
									v.address_line,
									v.city,
									v.state,
									v.postal_code
								].filter(Boolean).join(", ")],
								["Status", v.status],
								["Applied", dateLabel(v.created_at)]
							].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-muted/40 p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-xs font-bold capitalize text-muted-foreground",
									children: label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 text-sm",
									children: String(value ?? "—")
								})]
							}, String(label)))
						}),
						v.rejection_reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "rounded-xl bg-muted p-3 text-sm",
							children: ["Current rejection reason: ", v.rejection_reason]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: action.busy || v.status === "approved",
								onClick: () => void decide(true),
								children: "Approve vendor"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: action.busy || v.status === "rejected",
								variant: "destructive",
								onClick: () => setRejecting(true),
								children: "Reject application"
							})]
						}),
						rejecting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-border p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Reason for rejection",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										required: true,
										minLength: 2,
										maxLength: 500,
										className: `${ctl} h-24 py-2`,
										value: reason,
										onChange: (e) => setReason(e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "The reason is submitted to the API so it can be shown to the vendor."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										disabled: action.busy || reason.trim().length < 2,
										variant: "destructive",
										onClick: () => void decide(false),
										children: "Confirm rejection"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										onClick: () => setRejecting(false),
										children: "Cancel"
									})]
								})
							]
						})
					]
				});
			})()
		})]
	});
}
function Products() {
	const [status, setStatus] = (0, import_react.useState)("pending");
	const resource = usePagedResource((params) => adminApi.products(params), { status });
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detail = useLiveData(() => selected ? adminApi.product(selected) : Promise.resolve(null), [selected]);
	const [reason, setReason] = (0, import_react.useState)("");
	const [rejecting, setRejecting] = (0, import_react.useState)(false);
	const action = useAction();
	const rows = rowsOf(resource.data);
	const moderate = async (approve) => {
		if (!selected) return;
		if (await action.run(() => approve ? adminApi.approveProduct(selected) : adminApi.rejectProduct(selected, reason.trim())) !== void 0) {
			resource.reload();
			detail.reload();
			setRejecting(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Product approval queue",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Product status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: ctl,
						value: status,
						onChange: (e) => {
							setStatus(e.target.value);
							resource.setPage(1);
						},
						children: [
							"pending",
							"approved",
							"rejected"
						].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
					search: resource.search,
					setSearch: resource.setSearch,
					submit: resource.submitSearch
				})]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "image",
								label: "Image",
								render: (row) => {
									const image = row.image_url || row.image?.url || row.image;
									return typeof image === "string" && image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: image,
										alt: "",
										className: "size-10 rounded-lg object-cover"
									}) : "—";
								}
							},
							{
								key: "name",
								label: "Product",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.name || "—" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["SKU ", r.sku || "—"]
									})
								] })
							},
							{
								key: "vendor",
								label: "Vendor",
								render: (r) => r.vendor?.business_name || r.vendor_name || "—"
							},
							{
								key: "price",
								label: "Price",
								render: (r) => money(r.price)
							},
							{
								key: "stock",
								label: "Stock"
							},
							{
								key: "status",
								label: "Status",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.status })
							},
							{
								key: "rejection_reason",
								label: "Rejection reason",
								render: (r) => r.rejection_reason || "—"
							},
							{
								key: "action",
								label: "Review",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => setSelected(idOf(r)),
									children: "Preview"
								})
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Product preview",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => {
					setSelected(null);
					setRejecting(false);
				},
				children: "Close"
			}),
			children: detail.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-xl bg-muted" }) : detail.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
				message: detail.error,
				retry: detail.reload
			}) : detail.data && (() => {
				const p = unwrap(detail.data);
				const images = Array.isArray(p.images) ? p.images : [];
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-4 md:grid-cols-[220px_1fr]",
							children: [images.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex gap-2 overflow-x-auto",
								children: images.map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: image.url || image.path,
									alt: p.name || "Product",
									className: "h-40 w-40 rounded-xl border border-border object-cover"
								}, image.id || image.url || index))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid h-40 place-items-center rounded-xl bg-muted text-sm text-muted-foreground",
								children: "No product images from API"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-2 text-sm sm:grid-cols-2",
								children: [
									["Name", p.name],
									["Vendor", p.vendor?.business_name || p.vendor_name],
									["SKU", p.sku],
									["Category", p.category?.name || p.category_name],
									["Price", money(p.price)],
									["Compare-at price", money(p.compare_at_price)],
									["Stock", p.stock],
									["Status", p.status],
									["Size / color", [p.variant_size, p.variant_color].filter(Boolean).join(" / ")],
									["Variant group", p.variant_group]
								].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-lg bg-muted/40 p-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-bold capitalize text-muted-foreground",
										children: k
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: String(v ?? "—") })]
								}, String(k)))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "whitespace-pre-wrap text-sm",
							children: p.description || "No description returned."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								disabled: action.busy || p.status === "approved",
								onClick: () => void moderate(true),
								children: "Approve product"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								disabled: action.busy || p.status === "rejected",
								onClick: () => setRejecting(true),
								children: "Reject product"
							})]
						}),
						rejecting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Rejection reason",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									required: true,
									minLength: 2,
									maxLength: 500,
									className: `${ctl} h-24 py-2`,
									value: reason,
									onChange: (e) => setReason(e.target.value)
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "destructive",
								disabled: action.busy || reason.trim().length < 2,
								onClick: () => void moderate(false),
								children: "Confirm rejection"
							})]
						})
					]
				});
			})()
		})]
	});
}
function Categories() {
	const resource = usePagedResource((params) => adminApi.categories(params), {});
	const [edit, setEdit] = (0, import_react.useState)(null);
	const action = useAction();
	const rows = rowsOf(resource.data);
	const startEdit = async (row) => {
		if (!row) {
			setEdit({
				name: "",
				description: "",
				parent_id: "",
				is_active: true,
				sort_order: 0
			});
			return;
		}
		const result = await action.run(() => adminApi.category(idOf(row)));
		if (result !== void 0) setEdit(unwrap(result));
	};
	const save = async (event) => {
		event.preventDefault();
		if (!edit) return;
		const fields = {
			name: String(edit.name || "").trim(),
			description: String(edit.description || "").trim(),
			is_active: Boolean(edit.is_active),
			sort_order: Number(edit.sort_order || 0)
		};
		const payload = edit.image_file instanceof File ? (() => {
			const form = new FormData();
			Object.entries(fields).forEach(([key, value]) => form.append(key, String(value)));
			if (edit.parent_id) form.append("parent_id", String(edit.parent_id));
			form.append("image", edit.image_file);
			return form;
		})() : {
			...fields,
			...edit.parent_id ? { parent_id: Number(edit.parent_id) } : {}
		};
		if (await action.run(() => edit.id ? adminApi.updateCategory(idOf(edit), payload) : adminApi.createCategory(payload)) !== void 0) {
			setEdit(null);
			resource.reload();
		}
	};
	const remove = async (id) => {
		if (!window.confirm("Delete this category? The API may reject deletion when products use it.")) return;
		if (await action.run(() => adminApi.deleteCategory(id)) !== void 0) resource.reload();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Category management",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
					search: resource.search,
					setSearch: resource.setSearch,
					submit: resource.submitSearch
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => void startEdit(),
					children: "Add category"
				})]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "name",
								label: "Category",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: ["/", r.slug || "—"]
									})
								] })
							},
							{
								key: "parent",
								label: "Parent",
								render: (r) => r.parent?.name || "—"
							},
							{
								key: "sort_order",
								label: "Sort order"
							},
							{
								key: "is_active",
								label: "Visibility",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.is_active === false ? "inactive" : "active" })
							},
							{
								key: "actions",
								label: "Actions",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => void startEdit(r),
											children: "Edit"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => void action.run(() => adminApi.patchCategory(idOf(r), { is_active: !r.is_active })).then((x) => x !== void 0 && resource.reload()),
											children: r.is_active === false ? "Activate" : "Deactivate"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "destructive",
											onClick: () => void remove(idOf(r)),
											children: "Delete"
										})
									]
								})
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: edit.id ? "Edit category" : "Create category",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: `${formGrid} max-w-3xl`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Name",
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Parent category",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: ctl,
							value: edit.parent_id || "",
							onChange: (e) => setEdit({
								...edit,
								parent_id: e.target.value || null
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "No parent"
							}), rows.filter((r) => r.id !== edit.id).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: r.id,
								children: r.name
							}, r.id))]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Description",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							className: `${ctl} h-24 py-2`,
							value: edit.description || "",
							onChange: (e) => setEdit({
								...edit,
								description: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Category image (optional)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "file",
							accept: "image/jpeg,image/png,image/webp",
							onChange: (e) => setEdit({
								...edit,
								image_file: e.target.files?.[0]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Sort order",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "0",
							value: edit.sort_order ?? 0,
							onChange: (e) => setEdit({
								...edit,
								sort_order: e.target.value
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
							disabled: action.busy,
							children: "Save category"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setEdit(null),
							children: "Cancel"
						})]
					})
				]
			})
		})]
	});
}
function Coupons() {
	const [status, setStatus] = (0, import_react.useState)("");
	const resource = usePagedResource((params) => adminApi.coupons(params), { status });
	const [edit, setEdit] = (0, import_react.useState)(null);
	const action = useAction();
	const rows = rowsOf(resource.data);
	const blank = {
		code: "",
		description: "",
		type: "percent",
		value: "",
		min_order_amount: "",
		max_discount: "",
		usage_limit: "",
		usage_limit_per_user: "",
		starts_at: "",
		expires_at: "",
		is_active: true
	};
	const save = async (e) => {
		e.preventDefault();
		if (!edit) return;
		const payload = {
			...edit,
			code: String(edit.code || "").trim().toUpperCase(),
			value: Number(edit.value),
			min_order_amount: edit.min_order_amount ? Number(edit.min_order_amount) : null,
			max_discount: edit.max_discount ? Number(edit.max_discount) : null,
			usage_limit: edit.usage_limit ? Number(edit.usage_limit) : null,
			usage_limit_per_user: edit.usage_limit_per_user ? Number(edit.usage_limit_per_user) : null
		};
		if (await action.run(() => edit.id ? adminApi.updateCoupon(idOf(edit), payload) : adminApi.createCoupon(payload)) !== void 0) {
			setEdit(null);
			resource.reload();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Coupons",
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
								resource.setPage(1);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "active",
									children: "Active"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "inactive",
									children: "Inactive"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
						search: resource.search,
						setSearch: resource.setSearch,
						submit: resource.submitSearch
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: () => setEdit({ ...blank }),
						children: "Create coupon"
					})
				]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "code",
								label: "Code",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.code }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: r.description || ""
									})
								] })
							},
							{
								key: "type",
								label: "Discount",
								render: (r) => r.type === "percent" ? `${r.value}%` : money(r.value)
							},
							{
								key: "starts_at",
								label: "Validity",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									dateLabel(r.starts_at),
									" – ",
									dateLabel(r.expires_at)
								] })
							},
							{
								key: "usage_count",
								label: "Usage",
								render: (r) => `${r.used_count ?? r.usage_count ?? 0}${r.usage_limit ? ` / ${r.usage_limit}` : ""}`
							},
							{
								key: "is_active",
								label: "Status",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.is_active ? "active" : "inactive" })
							},
							{
								key: "actions",
								label: "Actions",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: async () => {
											const full = await action.run(() => adminApi.coupon(idOf(r)));
											if (full !== void 0) setEdit(unwrap(full));
										},
										children: "Edit"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "destructive",
										onClick: () => {
											if (window.confirm(`Delete coupon ${r.code}?`)) action.run(() => adminApi.deleteCoupon(idOf(r))).then((x) => x !== void 0 && resource.reload());
										},
										children: "Delete"
									})]
								})
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), edit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: edit.id ? "Edit coupon" : "Create coupon",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: save,
				className: `${formGrid} max-w-4xl`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Coupon code",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							required: true,
							value: edit.code || "",
							onChange: (e) => setEdit({
								...edit,
								code: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Discount type",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: ctl,
							value: edit.type || "percent",
							onChange: (e) => setEdit({
								...edit,
								type: e.target.value
							}),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "percent",
								children: "Percentage"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "fixed",
								children: "Fixed amount"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Discount value",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							required: true,
							type: "number",
							min: "0.01",
							max: edit.type === "percent" ? 100 : void 0,
							step: "0.01",
							value: edit.value || "",
							onChange: (e) => setEdit({
								...edit,
								value: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Minimum order",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "0",
							step: "0.01",
							value: edit.min_order_amount ?? "",
							onChange: (e) => setEdit({
								...edit,
								min_order_amount: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Maximum discount",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "0",
							step: "0.01",
							value: edit.max_discount ?? "",
							onChange: (e) => setEdit({
								...edit,
								max_discount: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Total use limit",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "1",
							value: edit.usage_limit ?? "",
							onChange: (e) => setEdit({
								...edit,
								usage_limit: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Per customer limit",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "1",
							value: edit.usage_limit_per_user ?? "",
							onChange: (e) => setEdit({
								...edit,
								usage_limit_per_user: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Starts",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "datetime-local",
							value: String(edit.starts_at || "").slice(0, 16),
							onChange: (e) => setEdit({
								...edit,
								starts_at: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Expires",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "datetime-local",
							value: String(edit.expires_at || "").slice(0, 16),
							onChange: (e) => setEdit({
								...edit,
								expires_at: e.target.value
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Description",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: edit.description || "",
							onChange: (e) => setEdit({
								...edit,
								description: e.target.value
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
							disabled: action.busy,
							children: "Save coupon"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setEdit(null),
							children: "Cancel"
						})]
					})
				]
			})
		})]
	});
}
function Customers() {
	const [active, setActive] = (0, import_react.useState)("");
	const resource = usePagedResource((params) => adminApi.customers(params), { is_active: active });
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detail = useLiveData(() => selected ? adminApi.customer(selected) : Promise.resolve(null), [selected]);
	const action = useAction();
	const rows = rowsOf(resource.data);
	const toggle = async (row) => {
		const next = !(row.is_active === false || row.is_active === 0);
		if (!next && !window.confirm(`Block ${row.full_name || row.email || "this customer"}? The API revokes active sessions.`)) return;
		if (await action.run(() => adminApi.customerStatus(idOf(row), next)) !== void 0) resource.reload();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Customers",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Account status",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: ctl,
						value: active,
						onChange: (e) => {
							setActive(e.target.value);
							resource.setPage(1);
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: "All"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "1",
								children: "Active"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0",
								children: "Blocked"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
					search: resource.search,
					setSearch: resource.setSearch,
					submit: resource.submitSearch
				})]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "full_name",
								label: "Customer",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.full_name || `${r.first_name || ""} ${r.last_name || ""}` }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: r.email
									})
								] })
							},
							{
								key: "phone",
								label: "Phone"
							},
							{
								key: "created_at",
								label: "Joined",
								render: (r) => dateLabel(r.created_at)
							},
							{
								key: "is_active",
								label: "Status",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.is_active === false || r.is_active === 0 ? "blocked" : "active" })
							},
							{
								key: "actions",
								label: "Actions",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => setSelected(idOf(r)),
										children: "Details"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										onClick: () => void toggle(r),
										children: r.is_active === false || r.is_active === 0 ? "Unblock" : "Block"
									})]
								})
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Customer details",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setSelected(null),
				children: "Close"
			}),
			children: detail.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-20 animate-pulse rounded-xl bg-muted" }) : detail.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
				message: detail.error,
				retry: detail.reload
			}) : detail.data && (() => {
				const c = unwrap(detail.data);
				const orders = Array.isArray(c.orders) ? c.orders : rowsOf(c.orders || {});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [
								["Name", c.full_name || `${c.first_name || ""} ${c.last_name || ""}`],
								["Email", c.email],
								["Phone", c.phone],
								["Status", c.is_active === false || c.is_active === 0 ? "Blocked" : "Active"],
								["Created", dateLabel(c.created_at)]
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
							children: "Order history"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
							rows: orders,
							empty: "No customer orders returned by the API.",
							columns: [
								{
									key: "order_number",
									label: "Order",
									render: (o) => o.order_number || `#${o.id}`
								},
								{
									key: "created_at",
									label: "Date",
									render: (o) => dateLabel(o.created_at)
								},
								{
									key: "status",
									label: "Status",
									render: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: o.status })
								},
								{
									key: "total",
									label: "Total",
									render: (o) => money(o.total)
								}
							]
						})
					]
				});
			})()
		})]
	});
}
function Orders() {
	const [status, setStatus] = (0, import_react.useState)("");
	const [payment, setPayment] = (0, import_react.useState)("");
	const resource = usePagedResource((params) => adminApi.orders(params), {
		status,
		payment_status: payment
	});
	const [selected, setSelected] = (0, import_react.useState)(null);
	const detail = useLiveData(() => selected ? adminApi.order(selected) : Promise.resolve(null), [selected]);
	const action = useAction();
	const rows = rowsOf(resource.data);
	const order = detail.data ? unwrap(detail.data) : null;
	const updatePart = async (id, next) => {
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
		if (await action.run(() => adminApi.updateVendorOrder(idOf(order), id, body)) !== void 0) {
			detail.reload();
			resource.reload();
		}
	};
	const markPaid = async () => {
		if (!selected || !window.confirm("Confirm that the COD amount was physically collected before recording payment?")) return;
		if (await action.run(() => adminApi.setPayment(selected, "paid")) !== void 0) {
			detail.reload();
			resource.reload();
		}
	};
	const invoice = async () => {
		if (!selected) return;
		const blob = await action.run(() => adminApi.invoice(selected));
		if (blob instanceof Blob) {
			const url = URL.createObjectURL(blob);
			const link = document.createElement("a");
			link.href = url;
			link.target = "_blank";
			link.rel = "noopener";
			link.click();
			window.setTimeout(() => URL.revokeObjectURL(url), 6e4);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Marketplace orders",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Fulfillment",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: ctl,
							value: status,
							onChange: (e) => {
								setStatus(e.target.value);
								resource.setPage(1);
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
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Payment",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: ctl,
							value: payment,
							onChange: (e) => {
								setPayment(e.target.value);
								resource.setPage(1);
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "All"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "pending",
									children: "Pending"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "paid",
									children: "Paid"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "refunded",
									children: "Refunded"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
						search: resource.search,
						setSearch: resource.setSearch,
						submit: resource.submitSearch
					})
				]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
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
								key: "customer",
								label: "Customer",
								render: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									o.customer?.full_name || o.user?.full_name || "—",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: o.customer?.email || o.user?.email || ""
									})
								] })
							},
							{
								key: "created_at",
								label: "Placed",
								render: (o) => dateLabel(o.created_at)
							},
							{
								key: "status",
								label: "Fulfillment",
								render: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: o.status })
							},
							{
								key: "payment_status",
								label: "Payment",
								render: (o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: o.payment_status })
							},
							{
								key: "total",
								label: "Total",
								render: (o) => money(o.total)
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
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
						className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
						children: [
							["Customer", order.customer?.full_name || order.user?.full_name],
							["Email", order.customer?.email || order.user?.email],
							["Payment", order.payment_status],
							["Fulfillment", order.status],
							["Total", money(order.total)],
							["Address", [
								order.ship_address_line1,
								order.ship_city,
								order.ship_state,
								order.ship_postal_code
							].filter(Boolean).join(", ")],
							["Carrier", order.carrier],
							["Tracking", order.tracking_number]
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => void invoice(),
							children: "Download invoice"
						}), String(order.payment_method) === "cod" && String(order.payment_status) !== "paid" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							onClick: () => void markPaid(),
							children: "Record collected COD payment"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-bold",
						children: "Vendor fulfillment"
					}),
					Array.isArray(order.vendor_orders) && order.vendor_orders.length ? order.vendor_orders.map((part) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 rounded-xl border border-border p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: part.vendor?.business_name || part.vendor_name || "Vendor" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: part.status }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [
											part.carrier || "",
											" ",
											part.tracking_number || ""
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "list-disc pl-5 text-sm",
								children: (part.items || []).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									item.name || item.product?.name,
									" × ",
									item.quantity,
									" ·",
									" ",
									money(item.total || item.price)
								] }, item.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: (Array.isArray(part.allowed_next_statuses) ? part.allowed_next_statuses : []).map((next) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "outline",
									disabled: action.busy,
									onClick: () => void updatePart(idOf(part), next),
									children: ["Set ", next.replaceAll("_", " ")]
								}, next))
							})
						]
					}, part.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "No vendor order breakdown was returned." })
				]
			})
		})]
	});
}
function Returns() {
	const [status, setStatus] = (0, import_react.useState)("");
	const resource = usePagedResource((params) => adminApi.returns(params), { status });
	const action = useAction();
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [reference, setReference] = (0, import_react.useState)("");
	const [restock, setRestock] = (0, import_react.useState)(false);
	const rows = rowsOf(resource.data);
	const update = async (next) => {
		if (!selected) return;
		if (next === "refunded" && !window.confirm("Confirm the customer has already been repaid outside this API. This action only records the refund reference and does not move money.")) return;
		const body = { status: next };
		if (next === "refunded") {
			if (!reference.trim()) return;
			body.reference = reference.trim();
			body.restock = restock;
		}
		if (await action.run(() => adminApi.updateReturn(idOf(selected), body)) !== void 0) {
			setSelected(null);
			setReference("");
			resource.reload();
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
			title: "Return requests",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Status",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: ctl,
					value: status,
					onChange: (e) => {
						setStatus(e.target.value);
						resource.setPage(1);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "All"
					}), [
						"requested",
						"approved",
						"rejected",
						"refunded"
					].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))]
				})
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
					loading: resource.loading,
					error: resource.error,
					retry: resource.reload,
					empty: !rows.length,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns: [
							{
								key: "id",
								label: "Return",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "link",
									className: "h-auto p-0",
									onClick: () => setSelected(r),
									children: r.return_number || `#${r.id}`
								})
							},
							{
								key: "order",
								label: "Order",
								render: (r) => r.order?.order_number || `#${r.order_id || "—"}`
							},
							{
								key: "customer",
								label: "Customer",
								render: (r) => r.customer?.full_name || r.order?.customer?.full_name || "—"
							},
							{
								key: "item",
								label: "Item",
								render: (r) => r.order_item?.product?.name || r.product?.name || r.item_name || "—"
							},
							{
								key: "reason",
								label: "Reason",
								render: (r) => r.reason || "—"
							},
							{
								key: "amount",
								label: "Requested refund",
								render: (r) => money(r.amount ?? r.refund_amount)
							},
							{
								key: "status",
								label: "Status",
								render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.status })
							}
						]
					})
				}),
				!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
					value: resource.data,
					onPage: resource.setPage
				})
			]
		}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: `Return #${selected.id}`,
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				onClick: () => setSelected(null),
				children: "Close"
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm",
						children: [
							selected.reason || "No reason returned",
							" · Requested amount",
							" ",
							money(selected.amount ?? selected.refund_amount)
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [selected.status === "requested" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void update("approved"),
							children: "Approve request"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "destructive",
							onClick: () => void update("rejected"),
							children: "Reject request"
						})] }), selected.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid w-full gap-3 sm:grid-cols-[1fr_auto_auto]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Refund receipt reference (refund must already be paid)",
									required: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										required: true,
										value: reference,
										onChange: (e) => setReference(e.target.value)
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 self-end pb-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: restock,
										onChange: (e) => setRestock(e.target.checked)
									}), "Restock item"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									className: "self-end",
									disabled: !reference.trim() || action.busy,
									onClick: () => void update("refunded"),
									children: "Record refund paid"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "The API records an externally completed refund; it does not submit a payment or refund."
					})
				]
			})
		})]
	});
}
function Reviews() {
	const [status, setStatus] = (0, import_react.useState)("");
	const resource = usePagedResource((params) => adminApi.reviews(params), { status });
	const action = useAction();
	const rows = rowsOf(resource.data);
	const moderate = async (row, next) => {
		if (await action.run(() => adminApi.reviewStatus(idOf(row), next)) !== void 0) resource.reload();
	};
	const remove = async (row) => {
		if (!window.confirm("Permanently delete this review?")) return;
		if (await action.run(() => adminApi.deleteReview(idOf(row))) !== void 0) resource.reload();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionCard, {
		title: "Review moderation",
		actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "Visibility",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					className: ctl,
					value: status,
					onChange: (e) => {
						setStatus(e.target.value);
						resource.setPage(1);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: "All"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "published",
							children: "Published"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "hidden",
							children: "Hidden"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "pending",
							children: "Pending"
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchBox, {
				search: resource.search,
				setSearch: resource.setSearch,
				submit: resource.submitSearch
			})]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: action.error }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
				loading: resource.loading,
				error: resource.error,
				retry: resource.reload,
				empty: !rows.length,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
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
							label: "Review",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-md whitespace-pre-wrap",
								children: r.comment || r.body || "—"
							})
						},
						{
							key: "status",
							label: "Status",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: r.status })
						},
						{
							key: "actions",
							label: "Actions",
							render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									onClick: () => void moderate(r, String(r.status) === "published" ? "hidden" : "published"),
									children: String(r.status) === "published" ? "Hide" : "Publish"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "destructive",
									onClick: () => void remove(r),
									children: "Delete"
								})]
							})
						}
					]
				})
			}),
			!resource.loading && !resource.error && resource.data && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pager, {
				value: resource.data,
				onPage: resource.setPage
			})
		]
	});
}
function Reports() {
	const [kind, setKind] = (0, import_react.useState)("sales");
	const [range, setRange] = (0, import_react.useState)("30d");
	const [from, setFrom] = (0, import_react.useState)("");
	const [to, setTo] = (0, import_react.useState)("");
	const [group, setGroup] = (0, import_react.useState)("daily");
	const [threshold, setThreshold] = (0, import_react.useState)("5");
	const [limit, setLimit] = (0, import_react.useState)("100");
	const params = {
		range,
		...range === "custom" ? {
			from,
			to
		} : {},
		group_by: group,
		...kind === "inventory" ? {
			threshold: Number(threshold),
			limit: Number(limit)
		} : {}
	};
	const resource = useLiveData(() => range === "custom" && (!from || !to) ? Promise.resolve(null) : adminApi.report(kind, params), [
		kind,
		range,
		from,
		to,
		group,
		threshold,
		limit
	]);
	const payload = resource.data ? Array.isArray(resource.data.data) ? resource.data : unwrap(resource.data) : null;
	const rows = (0, import_react.useMemo)(() => payload ? rowsOf(payload) : [], [payload]);
	const summary = payload?.summary;
	const download = async () => {
		try {
			const blob = await adminApi.reportCsv(kind, params);
			const url = URL.createObjectURL(blob);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = `shopsy-${kind}-report-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
			anchor.click();
			URL.revokeObjectURL(url);
		} catch (cause) {
			window.alert(cause instanceof Error ? cause.message : "CSV export failed");
		}
	};
	const columns = (0, import_react.useMemo)(() => {
		const sample = rows[0];
		return sample ? Object.keys(sample).filter((key) => typeof sample[key] !== "object" || sample[key] === null).map((key) => ({
			key,
			label: key.replaceAll("_", " ")
		})) : [];
	}, [rows]);
	const dateKey = columns.find((column) => /date|week|month|period/i.test(column.key))?.key;
	const valueKey = columns.find((column) => /sales|revenue|subtotal|amount|total|orders|units|count/i.test(column.key))?.key;
	const chartRows = dateKey && valueKey ? rows.map((row) => ({
		label: String(row[dateKey] ?? ""),
		value: Number(row[valueKey] ?? 0)
	})) : [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Reports",
			actions: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Report",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							className: ctl,
							value: kind,
							onChange: (e) => setKind(e.target.value),
							children: [
								"sales",
								"products",
								"vendors",
								"customers",
								"coupons",
								"inventory"
							].map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: x }, x))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Range",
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
					}),
					range === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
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
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Grouping",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							className: ctl,
							value: group,
							onChange: (e) => setGroup(e.target.value),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "daily" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "weekly" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "monthly" })
							]
						})
					}),
					kind === "inventory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Low-stock threshold",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "0",
							value: threshold,
							onChange: (e) => setThreshold(e.target.value)
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Row limit",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "number",
							min: "1",
							max: "500",
							value: limit,
							onChange: (e) => setLimit(e.target.value)
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						disabled: range === "custom" && (!from || !to),
						onClick: () => void download(),
						children: "Export CSV"
					})
				]
			}),
			children: resource.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-32 animate-pulse rounded-xl bg-muted" }) : resource.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
				message: resource.error,
				retry: resource.reload
			}) : range === "custom" && (!from || !to) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Choose both dates to load this report."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [
					summary && typeof summary === "object" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-4",
						children: flattenMetrics(summary).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-background p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold capitalize text-muted-foreground",
								children: item.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 text-xl font-extrabold",
								children: /amount|revenue|sales|subtotal/i.test(item.label) ? money(item.value) : Number(item.value).toLocaleString("en-IN")
							})]
						}, item.key))
					}),
					chartRows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-64 rounded-xl border border-border bg-background p-3",
						"aria-label": "Report chart",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AreaChart, {
								data: chartRows,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "hsl(var(--border))"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, { dataKey: "label" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { formatter: (value) => kind === "sales" ? money(value) : Number(value).toLocaleString("en-IN") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Area, {
										type: "monotone",
										dataKey: "value",
										stroke: "hsl(var(--primary))",
										fill: "hsl(var(--primary) / 0.12)"
									})
								]
							})
						})
					}),
					rows.length && columns.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
						rows,
						columns
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: "No report rows were returned for this range." })
				]
			})
		})
	});
}
function SettingsPanel() {
	const resource = useLiveData(() => adminApi.latestArrivalSettings(), []);
	const [days, setDays] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [success, setSuccess] = (0, import_react.useState)("");
	const stored = resource.data ? unwrap(resource.data)?.duration_days : null;
	const save = async (e) => {
		e.preventDefault();
		const number = Number(days);
		if (!Number.isInteger(number) || number < 1 || number > 365) {
			setError("Enter a whole number from 1 to 365.");
			return;
		}
		setSaving(true);
		setError("");
		setSuccess("");
		try {
			const result = await adminApi.updateLatestArrivalSettings(number);
			setSuccess(`Latest arrivals duration saved as ${unwrap(result)?.duration_days ?? number} days.`);
			resource.reload();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Could not save setting.");
		} finally {
			setSaving(false);
		}
	};
	const health = useLiveData(() => import("./_ssr/api-CzpM0E5x.mjs").then((n) => n.r).then((n) => n.r).then(({ publicApi }) => publicApi.health()), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Marketplace settings",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
				loading: resource.loading,
				error: resource.error,
				retry: resource.reload,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: save,
					className: "max-w-xl space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "The backend controls when products are marked as latest arrivals. Allowed duration is 1–365 days."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Latest arrivals duration (days)",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								type: "number",
								min: "1",
								max: "365",
								step: "1",
								value: days || stored || "",
								onChange: (e) => setDays(e.target.value)
							})
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: error }),
						success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "text-sm font-semibold text-primary",
							children: success
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: saving,
							children: saving ? "Saving…" : "Save setting"
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "API health",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: health.loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted-foreground",
					children: "Checking API health…"
				}) : health.error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: "unavailable" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm",
						children: health.error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "sm",
						variant: "outline",
						onClick: health.reload,
						children: "Retry"
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: String(unwrap(health.data)?.status || "connected") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted-foreground",
					children: "Live health response received from the configured service."
				})] })
			})
		})]
	});
}
function ProfilePanel() {
	const [profile, setProfile] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmation, setConfirmation] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const resource = useLiveData(() => authApi.me(), []);
	const user = resource.data ? unwrap(resource.data) : null;
	const fullName = String(user?.full_name || user?.name || "").trim().split(/\s+/);
	const values = Object.keys(profile).length ? profile : {
		...user || {},
		first_name: user?.first_name || fullName[0] || "",
		last_name: user?.last_name || fullName.slice(1).join(" ")
	};
	const update = (key, value) => setProfile((old) => ({
		...values,
		...old,
		[key]: value
	}));
	const saveProfile = async (e) => {
		e.preventDefault();
		setBusy(true);
		setError("");
		setMessage("");
		try {
			await customerApi.profile({
				first_name: values.first_name,
				last_name: values.last_name
			});
			setMessage("Profile saved from the API response.");
			resource.reload();
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Profile update failed.");
		} finally {
			setBusy(false);
		}
	};
	const savePassword = async (e) => {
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
				current_password: profile.current_password,
				password,
				password_confirmation: confirmation
			});
			setMessage("Password change saved.");
			setPassword("");
			setConfirmation("");
			setProfile((old) => ({
				...old,
				current_password: ""
			}));
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Password update failed.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Admin profile",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResourceState, {
				loading: resource.loading,
				error: resource.error,
				retry: resource.reload,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: saveProfile,
					className: `${formGrid} max-w-3xl`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "First name",
							required: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								required: true,
								value: values.first_name || "",
								onChange: (e) => update("first_name", e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Last name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: values.last_name || "",
								onChange: (e) => update("last_name", e.target.value)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Email",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: values.email || ""
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Role",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: true,
								value: values.role || "super_admin"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActionError, { message: error }),
						message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-primary",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							disabled: busy,
							children: "Save profile"
						})
					]
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionCard, {
			title: "Change password",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: savePassword,
				className: "grid max-w-3xl gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Current password",
						required: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							required: true,
							value: profile.current_password || "",
							onChange: (e) => setProfile({
								...profile,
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
						label: "Confirm new password",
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
						children: "Update password"
					})
				]
			})
		})]
	});
}
function AdminSection() {
	const { section } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPortal, { section });
}
//#endregion
export { AdminSection as component };
