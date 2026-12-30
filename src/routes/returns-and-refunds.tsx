import { createFileRoute } from "@tanstack/react-router";
import PolicyPage from "@/components/shop/PolicyPage";

export const Route = createFileRoute("/returns-and-refunds")({
  head: () => ({ meta: [{ title: "Returns & Refunds | Shopsy Bazaar" }] }),
  component: () => <PolicyPage path="/returns-and-refunds" />,
});
