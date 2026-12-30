import { i as __toESM } from "../_runtime.mjs";
import { a as clearToken, c as getToken, n as api } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as cn, t as Button } from "./button-zOf3hx4V.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as Menu, J as ArrowUp, Q as ArrowDownUp, X as ArrowLeft, Z as ArrowDown, et as Activity, i as UserRound, k as LogOut, n as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shared-KmG9uyZT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var PortalContext = (0, import_react.createContext)(null);
function dataOf(value) {
	if (value && typeof value === "object" && "data" in value && value.data != null) return value.data;
	return value;
}
function rowsOf(value) {
	const data = dataOf(value);
	if (Array.isArray(data)) return data;
	if (Array.isArray(data?.data)) return data.data;
	if (Array.isArray(data?.items)) return data.items;
	if (Array.isArray(value?.data?.data)) return value.data.data;
	return [];
}
function pageInfo(value) {
	const data = dataOf(value);
	const meta = data?.meta || value?.meta || {};
	return {
		page: Number(meta.current_page ?? meta.page ?? data?.current_page ?? 1),
		pages: Number(meta.last_page ?? meta.pages ?? data?.last_page ?? 1),
		total: Number(meta.total ?? data?.total ?? rowsOf(value).length),
		perPage: Number(meta.per_page ?? 15)
	};
}
function money(value, currency = "INR") {
	const amount = Number(value);
	if (!Number.isFinite(amount)) return "—";
	try {
		return new Intl.NumberFormat("en-IN", {
			style: "currency",
			currency,
			maximumFractionDigits: 2
		}).format(amount);
	} catch {
		return String(amount);
	}
}
var dateLabel = (value) => value ? new Date(String(value)).toLocaleDateString("en-IN", {
	day: "numeric",
	month: "short",
	year: "numeric"
}) : "—";
var statusText = (value) => String(value ?? "unknown").replaceAll("_", " ");
function errorText(error) {
	if (error && typeof error === "object" && "fields" in error) {
		const fields = error.fields;
		const first = Object.values(fields || {}).flat()[0];
		if (first) return first;
	}
	return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}
function useLiveData(loader, deps = []) {
	const [data, setData] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)("");
	const [version, setVersion] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let current = true;
		setLoading(true);
		setError("");
		loader().then((result) => {
			if (current) setData(result);
		}).catch((cause) => {
			if (current) setError(errorText(cause));
		}).finally(() => {
			if (current) setLoading(false);
		});
		return () => {
			current = false;
		};
	}, [...deps, version]);
	return {
		data,
		loading,
		error,
		reload: () => setVersion((x) => x + 1),
		setData
	};
}
var cardClass = "rounded-2xl border border-border bg-card p-5 shadow-card";
function LoadingBlock({ label = "Loading marketplace data…" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cardClass,
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mb-3 h-4 w-40 animate-pulse rounded bg-muted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-24 animate-pulse rounded-xl bg-muted" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: label
			})
		]
	});
}
function ErrorBlock({ message, retry }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-destructive/30 bg-destructive/5 p-5",
		role: "alert",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold text-destructive",
			children: message
		}), retry && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			className: "mt-3",
			onClick: retry,
			children: "Try again"
		})]
	});
}
function EmptyBlock({ children = "No records returned by the API." }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground",
		children
	});
}
function StatusBadge({ value }) {
	const text = statusText(value);
	const good = [
		"active",
		"approved",
		"published",
		"delivered",
		"paid"
	].includes(String(value).toLowerCase());
	const danger = [
		"rejected",
		"cancelled",
		"hidden",
		"blocked",
		"failed"
	].includes(String(value).toLowerCase());
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${good ? "bg-primary/10 text-primary" : danger ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`,
		children: text
	});
}
function DataTable({ columns, rows, empty = "No records returned by the API." }) {
	const [sort, setSort] = (0, import_react.useState)(null);
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyBlock, { children: empty });
	const sortedRows = sort ? [...rows].sort((left, right) => {
		const a = left[sort.key];
		const b = right[sort.key];
		const numericA = Number(a);
		const numericB = Number(b);
		const result = a == null || b == null ? String(a ?? "").localeCompare(String(b ?? "")) : Number.isFinite(numericA) && Number.isFinite(numericB) ? numericA - numericB : String(a).localeCompare(String(b), void 0, {
			numeric: true,
			sensitivity: "base"
		});
		return sort.direction === "asc" ? result : -result;
	}) : rows;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto rounded-xl border border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full min-w-[640px] text-left text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
				className: "bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "px-4 py-3",
					"aria-sort": sort?.key === col.key ? sort.direction === "asc" ? "ascending" : "descending" : "none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "inline-flex items-center gap-1.5 text-left hover:text-foreground",
						onClick: () => setSort((current) => current?.key === col.key ? {
							key: col.key,
							direction: current.direction === "asc" ? "desc" : "asc"
						} : {
							key: col.key,
							direction: "asc"
						}),
						children: [col.label, sort?.key === col.key ? sort.direction === "asc" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownUp, { className: "size-3 opacity-50" })]
					})
				}, col.key)) })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
				className: "divide-y divide-border",
				children: sortedRows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
					className: "align-top",
					children: columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3",
						children: col.render ? col.render(row) : String(row[col.key] ?? "—")
					}, col.key))
				}, String(row.id ?? row.uuid ?? index)))
			})]
		})
	});
}
function Pager({ value, onPage }) {
	const info = pageInfo(value);
	if (info.pages <= 1) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center justify-between gap-3 text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			"Page ",
			info.page,
			" of ",
			info.pages,
			" · ",
			info.total,
			" records"
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "outline",
				disabled: info.page <= 1,
				onClick: () => onPage(info.page - 1),
				children: "Previous"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "outline",
				disabled: info.page >= info.pages,
				onClick: () => onPage(info.page + 1),
				children: "Next"
			})]
		})]
	});
}
function PortalFrame({ panel, section, children, nav }) {
	const navigate = useNavigate();
	const [state, setState] = (0, import_react.useState)({
		user: null,
		busy: true,
		error: ""
	});
	const [mobileOpen, setMobileOpen] = (0, import_react.useState)(false);
	const [attempt, setAttempt] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const token = getToken(panel);
		if (!token) {
			navigate({ to: panel === "admin" ? "/admin" : "/vendor" });
			return;
		}
		let current = true;
		setState({
			user: null,
			busy: true,
			error: ""
		});
		api("/auth/me", { token }).then((response) => {
			const user = dataOf(response);
			if (!(panel === "admin" ? ["admin", "super_admin"].includes(String(user?.role)) : user?.role === "vendor")) throw Object.assign(/* @__PURE__ */ new Error("This account does not have access to this portal."), { status: 403 });
			if (panel === "vendor" && user?.vendor_profile?.status !== "approved") {
				setState({
					user,
					busy: false,
					error: ""
				});
				return;
			}
			setState({
				user,
				busy: false,
				error: ""
			});
		}).catch((cause) => {
			if (!current) return;
			const status = Number(cause?.status || 0);
			if (status === 401 || status === 403) {
				clearToken(panel);
				navigate({ to: panel === "admin" ? "/admin" : "/vendor" });
				return;
			}
			setState({
				user: null,
				busy: false,
				error: errorText(cause)
			});
		});
		return () => {
			current = false;
		};
	}, [
		panel,
		navigate,
		attempt
	]);
	const value = (0, import_react.useMemo)(() => ({
		...state,
		panel,
		retry: () => setAttempt((v) => v + 1)
	}), [state, panel]);
	const logout = async () => {
		try {
			const token = getToken(panel);
			if (token) await api("/auth/logout", {
				method: "POST",
				token
			});
		} catch {} finally {
			clearToken(panel);
			await navigate({ to: panel === "admin" ? "/admin" : "/vendor" });
		}
	};
	const title = panel === "admin" ? "Admin portal" : "Vendor portal";
	if (state.busy) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-background p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoadingBlock, { label: "Restoring your secure session…" })
		})
	});
	if (state.error) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-background p-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-2xl space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				className: "inline-flex items-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Storefront"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBlock, {
				message: state.error,
				retry: value.retry
			})]
		})
	});
	if (panel === "vendor" && state.user?.vendor_profile?.status !== "approved") {
		const status = String(state.user?.vendor_profile?.status || "pending");
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "min-h-screen bg-background p-4 sm:p-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: `${cardClass} mx-auto mt-12 max-w-xl space-y-4`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						className: "inline-flex items-center gap-2 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Storefront"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { value: status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 font-display text-2xl font-extrabold",
							children: status === "rejected" ? "Application needs attention" : "Vendor application pending"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: "Vendor dashboard access is available after the backend marks your application approved."
						}),
						state.user?.vendor_profile?.rejection_reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 rounded-xl bg-muted p-3 text-sm",
							children: ["Reason: ", state.user.vendor_profile.rejection_reason]
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => void logout(),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "mr-2 size-4" }), "Sign out"]
					})
				]
			})
		});
	}
	const active = nav.find((item) => item.id === section) || {
		id: section,
		label: section
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalContext.Provider, {
		value,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen bg-background text-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "lg:hidden",
							size: "icon",
							variant: "ghost",
							"aria-label": "Open navigation",
							onClick: () => setMobileOpen((x) => !x),
							children: mobileOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "flex items-center gap-2",
							"aria-label": "Back to storefront",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-9 place-items-center rounded-xl bg-hero font-display font-black text-primary-foreground shadow-brand",
								children: "S"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden font-display text-lg font-extrabold sm:inline",
								children: ["shopsy", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-marigold-deep",
									children: "bazaar"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "hidden h-6 w-px bg-border sm:block" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm font-bold",
							children: title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden text-right sm:block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-bold",
									children: state.user?.full_name || state.user?.name || [state.user?.first_name, state.user?.last_name].filter(Boolean).join(" ") || title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: state.user?.email || "Connected account"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "outline",
								onClick: () => void logout(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "mr-2 size-4" }), "Sign out"]
							})]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-[1600px]",
				children: [
					mobileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						"aria-label": "Close navigation overlay",
						className: "fixed inset-16 z-30 bg-foreground/20 lg:hidden",
						onClick: () => setMobileOpen(false)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: `${mobileOpen ? "translate-x-0" : "-translate-x-full"} fixed bottom-0 left-0 top-16 z-40 w-64 border-r border-border bg-card p-3 transition-transform lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-3 px-3 pt-3 text-xs font-bold uppercase tracking-wider text-muted-foreground",
							children: "Workspace"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "space-y-1",
							"aria-label": `${title} navigation`,
							children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: `/${panel}/${item.id}`,
								params: { section: item.id },
								onClick: () => setMobileOpen(false),
								className: `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active.id === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`,
								children: [item.icon || /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "size-4" }), item.label]
							}, item.id))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
						className: "min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-7 lg:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-5 flex flex-wrap items-end justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-1 flex items-center gap-1.5 text-xs text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/",
										className: "hover:text-primary",
										children: "Storefront"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "capitalize",
										children: statusText(active.label)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "font-display text-2xl font-extrabold sm:text-3xl",
								children: active.label
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-4" }), state.user?.email]
							})]
						}), children]
					})
				]
			})]
		})
	});
}
//#endregion
export { Pager as a, cardClass as c, errorText as d, money as f, Input as i, dataOf as l, useLiveData as m, EmptyBlock as n, PortalFrame as o, rowsOf as p, ErrorBlock as r, StatusBadge as s, DataTable as t, dateLabel as u };
