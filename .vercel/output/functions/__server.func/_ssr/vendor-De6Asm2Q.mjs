import { p as require_jsx_runtime } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { g as Outlet, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as LoginPage } from "./login-DcJWMEWz.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/vendor-De6Asm2Q.js
var import_jsx_runtime = require_jsx_runtime();
function VendorRoute() {
	return useRouterState({ select: (state) => state.location.pathname }).replace(/\/$/, "") === "/vendor" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginPage, { panel: "vendor" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
}
//#endregion
export { VendorRoute as component };
