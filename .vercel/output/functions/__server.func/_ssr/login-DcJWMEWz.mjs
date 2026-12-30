import { i as __toESM } from "../_runtime.mjs";
import { i as authApi, u as setToken } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-zOf3hx4V.mjs";
import { _ as lazyRouteComponent, b as Link, v as createFileRoute, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as PackageCheck, F as Heart, R as Eye, U as Check, Y as ArrowRight, h as ShoppingBag, j as LockKeyhole, m as ShoppingCart, z as EyeOff } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-DcJWMEWz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var $$splitComponentImporter = () => import("./login-CjF_WMW8.mjs");
var Route = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Sign in — Shopsy Bazaar" }, {
		name: "description",
		content: "Sign in to your Shopsy Bazaar account."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function LoginPage({ panel }) {
	const navigate = useNavigate();
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const submit = async (event) => {
		event.preventDefault();
		setBusy(true);
		setError("");
		try {
			const session = await authApi.login(email.trim(), password, panel);
			const expectedRole = panel === "admin" ? ["admin", "super_admin"] : panel === "vendor" ? ["vendor"] : ["customer"];
			if (!session?.token || !session.user || !expectedRole.includes(String(session.user.role))) throw new Error("The API returned an account that cannot use this sign-in page.");
			setToken(session.token, panel);
			if (panel === "admin") await navigate({
				to: "/admin/$section",
				params: { section: "dashboard" }
			});
			else if (panel === "vendor") await navigate({
				to: "/vendor/$section",
				params: { section: "dashboard" }
			});
			else await navigate({ to: "/" });
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Sign in failed");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-hero p-4 sm:p-6 lg:p-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-3xl sm:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.05fr_0.95fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative flex flex-col justify-between overflow-hidden px-6 py-7 text-primary-foreground sm:px-10 sm:py-9 lg:px-12 lg:py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hero-pattern pointer-events-none absolute inset-0 opacity-40" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							className: "inline-flex items-center gap-3",
							"aria-label": "Shopsy Bazaar home",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-11 place-items-center rounded-full bg-card text-xl font-extrabold text-primary shadow-brand",
								children: "S"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-display text-2xl font-extrabold tracking-tight text-primary-foreground",
								children: ["shopsy", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-marigold",
									children: "bazaar"
								})]
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 grid items-center gap-4 py-10 sm:gap-6 lg:grid-cols-[1fr_0.9fr] lg:py-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl",
								children: [
									"Welcome back to",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Shopsy ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-marigold",
										children: "Bazaar"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-md text-base leading-relaxed text-primary-foreground/85",
								children: "Sign in to browse marketplace products, save your wishlist, and shop with your account."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-7 space-y-3 text-sm font-semibold sm:text-base",
								children: [
									"Browse live marketplace products",
									"Save products to your wishlist",
									"Manage your cart and checkout"
								].map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-6 place-items-center rounded-full bg-card text-primary",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" })
									}), label]
								}, label))
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative mx-auto grid aspect-square w-full max-w-[19rem] place-items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 shadow-lift backdrop-blur-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-[12%] rounded-full border border-primary-foreground/20" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute left-[12%] top-[15%] grid size-14 place-items-center rounded-2xl bg-marigold text-marigold-foreground shadow-lift",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-7" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute right-[11%] top-[25%] grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-lift",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-6" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute bottom-[14%] right-[16%] grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lift",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "size-7" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid size-32 place-items-center rounded-[2rem] bg-card text-primary shadow-lift sm:size-36",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-16" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute bottom-[10%] left-[9%] rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-bold backdrop-blur-sm",
									children: "Marketplace catalog"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10 grid grid-cols-3 gap-2 sm:gap-3",
						children: [
							{
								icon: ShoppingBag,
								label: "Products"
							},
							{
								icon: Heart,
								label: "Wishlist"
							},
							{
								icon: PackageCheck,
								label: "Checkout"
							}
						].map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 text-center text-xs font-bold backdrop-blur-sm sm:text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" }), label]
						}, label))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "flex items-center justify-center bg-card px-5 py-8 sm:px-9 lg:px-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-7 text-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl font-extrabold text-foreground sm:text-4xl",
								children: panel === "admin" ? "Admin sign in" : panel === "vendor" ? "Vendor sign in" : "Sign in to your account"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground sm:text-base",
								children: panel === "admin" ? "Sign in to manage marketplace operations." : panel === "vendor" ? "Sign in to manage your approved store." : "Access your orders, wishlist, and more."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: submit,
							className: "space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-2 text-sm font-bold text-foreground",
									children: [
										"Email address ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											children: "*"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground",
												children: "@"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												required: true,
												type: "email",
												autoComplete: "username",
												value: email,
												onChange: (event) => setEmail(event.target.value),
												placeholder: "Enter your email address",
												className: "h-14 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm font-normal outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "block space-y-2 text-sm font-bold text-foreground",
									children: [
										"Password ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-primary",
											children: "*"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative block",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													required: true,
													type: showPassword ? "text" : "password",
													autoComplete: "current-password",
													value: password,
													onChange: (event) => setPassword(event.target.value),
													placeholder: "Enter your password",
													className: "h-14 w-full rounded-xl border border-input bg-background pl-12 pr-12 text-sm font-normal outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setShowPassword((visible) => !visible),
													"aria-label": showPassword ? "Hide password" : "Show password",
													className: "absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground",
													children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-5" })
												})
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/forgot-password",
										className: "text-sm font-bold text-primary hover:underline",
										children: "Forgot password?"
									})
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive",
									children: error
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									variant: "brand",
									size: "xl",
									disabled: busy,
									className: "h-14 w-full rounded-xl text-base",
									children: busy ? "Signing in…" : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: ["Sign in ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 size-5" })] })
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "my-7 border-t border-border" }),
						panel === "website" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-sm font-medium text-muted-foreground",
							children: [
								"Don’t have an account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/register",
									search: { type: "customer" },
									className: "ml-1 font-extrabold text-primary hover:underline",
									children: "Sign up"
								})
							]
						}),
						panel === "vendor" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-sm font-medium text-muted-foreground",
							children: [
								"Need a vendor account?",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/register",
									search: { type: "vendor" },
									className: "ml-1 font-extrabold text-primary hover:underline",
									children: "Apply here"
								})
							]
						})
					]
				})
			})]
		})
	});
}
//#endregion
export { Route as n, LoginPage as t };
