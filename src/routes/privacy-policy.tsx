import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({ meta: [{ title: "Privacy Policy | Shopsy Bazaar" }, { name: "description", content: "How Shopsy Bazaar handles personal information." }] }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return <main className="mx-auto max-w-3xl px-5 py-12 text-foreground sm:px-8">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Shopsy Bazaar</p>
    <h1 className="mt-3 text-4xl font-semibold">Privacy Policy</h1>
    <p className="mt-5 leading-7 text-muted-foreground">This policy explains how Shopsy Bazaar handles information when you browse the marketplace, create an account, or place an order.</p>
    <section className="mt-8 space-y-2"><h2 className="text-xl font-semibold">Information we collect</h2><p className="leading-7 text-muted-foreground">We may collect details you provide, including your name, email address, phone number, delivery address, account information, orders, and messages to support. The marketplace API may also process shopping information needed to provide its features.</p></section>
    <section className="mt-7 space-y-2"><h2 className="text-xl font-semibold">How we use and share information</h2><p className="leading-7 text-muted-foreground">We use information to manage accounts, process orders and returns, provide support, maintain marketplace security, and meet business record requirements. Sellers and delivery providers may receive information needed to fulfil purchases.</p></section>
    <section className="mt-7 space-y-2"><h2 className="text-xl font-semibold">Storage and choices</h2><p className="leading-7 text-muted-foreground">Browser storage may be used to keep your session, cart, and preferences available. You can manage account details through your account. Clearing browser storage may remove saved session or cart information.</p></section>
    <section className="mt-7 space-y-2"><h2 className="text-xl font-semibold">Retention and requests</h2><p className="leading-7 text-muted-foreground">We keep information for as long as needed to provide the service and meet legal, tax, security, or dispute-resolution requirements. You may request access, correction, or deletion through marketplace support, subject to records we are required to retain.</p></section>
    <p className="mt-10 border-t pt-5 text-sm text-muted-foreground">For privacy questions, use the support options provided by Shopsy Bazaar.</p>
  </main>;
}
