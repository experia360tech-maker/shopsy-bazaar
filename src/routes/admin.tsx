import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";

import { LoginPage } from "@/routes/login";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin sign in — Shopsy Bazaar" }] }),
  component: AdminRoute,
});

function AdminRoute() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname.replace(/\/$/, "") === "/admin" ? <LoginPage panel="admin" /> : <Outlet />;
}
