import { createFileRoute } from "@tanstack/react-router";

import { VendorPortal } from "@/components/portal/VendorPortal";

export const Route = createFileRoute("/vendor/$section")({
  head: () => ({ meta: [{ title: "Vendor workspace — Shopsy Bazaar" }] }),
  component: VendorSection,
});

function VendorSection() {
  const { section } = Route.useParams();
  return <VendorPortal section={section} />;
}
