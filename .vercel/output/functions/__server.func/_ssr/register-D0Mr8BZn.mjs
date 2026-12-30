import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/register-D0Mr8BZn.js
var $$splitComponentImporter = () => import("./register-VgeUxpz3.mjs");
var Route = createFileRoute("/register")({
	validateSearch: (search) => ({ type: search["type"] === "vendor" ? "vendor" : "customer" }),
	head: () => ({ meta: [{ title: "Create account — Shopsy Bazaar" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
