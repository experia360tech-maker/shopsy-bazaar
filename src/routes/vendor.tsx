import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";

import { LoginPage } from "@/routes/login";

export const Route = createFileRoute("/vendor")({
  head: () => ({ meta: [{ title: "Vendor sign in — Shopsy Bazaar" }] }),
  component: VendorRoute,
});

function VendorRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname.replace(/\/$/, "") === "/vendor" ? <LoginPage panel="vendor" /> : <Outlet />;
}
