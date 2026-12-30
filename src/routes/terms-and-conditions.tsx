import { createFileRoute } from "@tanstack/react-router";
import PolicyPage from "@/components/shop/PolicyPage";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({ meta: [{ title: "Terms & Conditions | Shopsy Bazaar" }] }),
  component: () => <PolicyPage path="/terms-and-conditions" />,
});
