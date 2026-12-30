import { _ as lazyRouteComponent, v as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Ctkm2C32.js
var $$splitComponentImporter = () => import("./routes-MJ7v_X_w.mjs");
var Route = createFileRoute("/")({
	validateSearch: (search) => typeof search["q"] === "string" ? { q: search["q"] } : {},
	head: () => ({ meta: [
		{ title: "Shopsy Bazaar Marketplace" },
		{
			name: "description",
			content: "Browse products from the Shopsy Bazaar marketplace."
		},
		{
			property: "og:title",
			content: "Shopsy Bazaar Marketplace"
		},
		{
			property: "og:description",
			content: "Browse marketplace products and shop online."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
