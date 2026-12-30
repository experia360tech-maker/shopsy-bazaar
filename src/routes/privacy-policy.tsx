import { createFileRoute } from "@tanstack/react-router";
import PolicyPage from "@/components/shop/PolicyPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy | Shopsy Bazaar" }] }),
  component: () => <PolicyPage path="/privacy-policy" />,
});
