import { createFileRoute } from "@tanstack/react-router";
import PolicyPage from "@/components/shop/PolicyPage";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({ meta: [{ title: "Shipping Policy | Shopsy Bazaar" }] }),
  component: () => <PolicyPage path="/shipping-policy" />,
});
