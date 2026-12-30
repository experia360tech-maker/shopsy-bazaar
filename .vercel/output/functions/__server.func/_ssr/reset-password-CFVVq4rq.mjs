import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-CFVVq4rq.js
var $$splitComponentImporter = () => import("./reset-password-CvtOy9pP.mjs");
var Route = createFileRoute("/reset-password")({
	validateSearch: (search) => ({
		token: typeof search["token"] === "string" ? search["token"] : "",
		email: typeof search["email"] === "string" ? search["email"] : ""
	}),
	head: () => ({ meta: [{ title: "Choose a new password — Shopsy Bazaar" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
