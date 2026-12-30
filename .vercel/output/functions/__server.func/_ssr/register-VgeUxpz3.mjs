import { i as __toESM } from "../_runtime.mjs";
import { i as authApi, u as setToken } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-zOf3hx4V.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { M as LoaderCircle, X as ArrowLeft, a as UserRoundPlus } from "../_libs/lucide-react.mjs";
import { t as Route } from "./register-D0Mr8BZn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-VgeUxpz3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CUSTOMER_FIELDS = [
	"first_name",
	"last_name",
	"email",
	"phone",
	"password",
	"password_confirmation"
];
var VENDOR_FIELDS = [
	"business_name",
	"business_phone",
	"tax_number",
	"address_line",
	"city",
	"state",
	"postal_code"
];
var TITLES = {
	first_name: "First name",
	last_name: "Last name",
	email: "Email",
	phone: "Phone",
	password: "Password",
	password_confirmation: "Confirm password",
	business_name: "Business name",
	business_phone: "Business phone",
	tax_number: "Tax number",
	address_line: "Business address",
	city: "City",
	state: "State",
	postal_code: "Postal code"
};
function RegisterPage() {
	const { type: initialType } = Route.useSearch();
	const navigate = useNavigate();
	const [type, setType] = (0, import_react.useState)(initialType);
	const [values, setValues] = (0, import_react.useState)({});
	const [error, setError] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const fields = type === "customer" ? CUSTOMER_FIELDS : [...CUSTOMER_FIELDS, ...VENDOR_FIELDS];
	const submit = async (event) => {
		event.preventDefault();
		setBusy(true);
		setError("");
		setMessage("");
		const payload = Object.fromEntries(fields.map((field) => [field, values[field] || ""]));
		try {
			const response = await (type === "customer" ? authApi.register(payload) : authApi.registerVendor(payload));
			if (type === "customer" && response?.token) {
				setToken(response.token, "website");
				await navigate({ to: "/" });
				return;
			}
			setMessage(type === "vendor" ? "Your vendor application was sent. The API will return approval status." : String(response?.message || "Your account was created. Sign in to continue."));
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Could not create account");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-hero px-4 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-2xl rounded-3xl bg-card p-6 shadow-lift sm:p-9",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/login",
					className: "inline-flex items-center gap-1 text-sm font-bold text-muted-foreground hover:text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to sign in"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 mt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-4 grid size-11 place-items-center rounded-xl bg-primary-soft text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRoundPlus, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-extrabold",
							children: "Create an account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Your details are submitted to the marketplace API."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 grid grid-cols-2 rounded-xl bg-muted p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setType("customer"),
						className: `rounded-lg px-3 py-2.5 text-sm font-bold ${type === "customer" ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`,
						children: "Customer"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setType("vendor"),
						className: `rounded-lg px-3 py-2.5 text-sm font-bold ${type === "vendor" ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`,
						children: "Vendor"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "grid gap-4 sm:grid-cols-2",
					children: [
						fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: `block space-y-1.5 text-sm font-bold ${field === "address_line" ? "sm:col-span-2" : ""}`,
							children: [TITLES[field], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								type: field.startsWith("password") ? "password" : field === "email" ? "email" : "text",
								autoComplete: field === "password" ? "new-password" : void 0,
								value: values[field] || "",
								onChange: (event) => setValues((current) => ({
									...current,
									[field]: event.target.value
								})),
								className: "h-11 w-full rounded-xl border border-input bg-background px-3 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
							})]
						}, field)),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive sm:col-span-2",
							children: error
						}),
						message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "rounded-xl border border-success/30 bg-success-soft p-3 text-sm sm:col-span-2",
							children: message
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							variant: "brand",
							size: "xl",
							disabled: busy,
							className: "w-full sm:col-span-2",
							children: [busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }), busy ? "Submitting…" : type === "vendor" ? "Submit vendor application" : "Create account"]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { RegisterPage as component };
