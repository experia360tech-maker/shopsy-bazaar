import { i as __toESM } from "../_runtime.mjs";
import { i as authApi } from "./api-CzpM0E5x.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { t as Button } from "./button-zOf3hx4V.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { P as KeyRound, X as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Route } from "./reset-password-CFVVq4rq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-CvtOy9pP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPasswordPage() {
	const { token, email } = Route.useSearch();
	const navigate = useNavigate();
	const [password, setPassword] = (0, import_react.useState)("");
	const [confirmation, setConfirmation] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const submit = async (event) => {
		event.preventDefault();
		setError("");
		if (!token || !email) {
			setError("This reset link is missing its API token or email. Request a new reset email.");
			return;
		}
		if (password !== confirmation) {
			setError("Passwords do not match.");
			return;
		}
		setBusy(true);
		try {
			await authApi.resetPassword({
				token,
				email,
				password,
				password_confirmation: confirmation
			});
			setDone(true);
			window.setTimeout(() => void navigate({ to: "/login" }), 1200);
		} catch (cause) {
			setError(cause instanceof Error ? cause.message : "Could not reset the password.");
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "grid min-h-screen place-items-center bg-hero px-4 py-10",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "w-full max-w-md rounded-3xl bg-card p-6 shadow-lift sm:p-9",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/login",
					className: "inline-flex items-center gap-1 text-sm font-bold text-muted-foreground hover:text-primary",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Back to sign in"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 mt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mb-4 grid size-11 place-items-center rounded-xl bg-primary-soft text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-extrabold",
							children: "Choose a new password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "The API validates the reset token and updates your password."
						}),
						email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-semibold",
							children: email
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-2 text-sm font-bold",
							children: ["New password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								minLength: 8,
								type: "password",
								autoComplete: "new-password",
								value: password,
								onChange: (e) => setPassword(e.target.value),
								className: "h-12 w-full rounded-xl border border-input bg-background px-4 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block space-y-2 text-sm font-bold",
							children: ["Confirm new password", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								required: true,
								minLength: 8,
								type: "password",
								autoComplete: "new-password",
								value: confirmation,
								onChange: (e) => setConfirmation(e.target.value),
								className: "h-12 w-full rounded-xl border border-input bg-background px-4 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
							})]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive",
							children: error
						}),
						done && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "rounded-xl border border-success/30 bg-success-soft p-3 text-sm",
							children: "Password reset completed. Returning to sign in…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "brand",
							size: "xl",
							disabled: busy || done,
							className: "w-full",
							children: busy ? "Saving…" : "Save new password"
						})
					]
				})
			]
		})
	});
}
//#endregion
export { ResetPasswordPage as component };
