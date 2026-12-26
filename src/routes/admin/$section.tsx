import { createFileRoute } from "@tanstack/react-router";

import { AdminPortal } from "@/components/portal/AdminPortal";

export const Route = createFileRoute("/admin/$section")({
  head: () => ({ meta: [{ title: "Admin workspace — Shopsy Bazaar" }] }),
  component: AdminSection,
});

function AdminSection() {
  const { section } = Route.useParams();
  return <AdminPortal section={section} />;
}
