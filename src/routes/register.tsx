import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2, UserRoundPlus } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { authApi, setToken, type ApiRecord } from "@/lib/api";

type AccountType = "customer" | "vendor";
const CUSTOMER_FIELDS = [
  "first_name",
  "last_name",
  "email",
  "phone",
  "password",
  "password_confirmation",
] as const;
const VENDOR_FIELDS = [
  "business_name",
  "business_phone",
  "tax_number",
  "address_line",
  "city",
  "state",
  "postal_code",
] as const;
const TITLES: Record<string, string> = {
  first_name: "First name",
  last_name: "Last name",
  email: "Email",
  phone: "Phone",
  password: "Password",
  password_confirmation: "Confirm password",
  business_name: "Business name",
  business_phone: "Business phone",
  tax_number: "Tax number",
  address_line: "Business address",
  city: "City",
  state: "State",
  postal_code: "Postal code",
};

export const Route = createFileRoute("/register")({
  validateSearch: (search: Record<string, unknown>) => ({
    type: search["type"] === "vendor" ? "vendor" : "customer",
  }),
  head: () => ({ meta: [{ title: "Create account — SDM cart" }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const { type: initialType } = Route.useSearch();
  const navigate = useNavigate();
  const [type, setType] = useState<AccountType>(initialType as AccountType);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const fields = type === "customer" ? CUSTOMER_FIELDS : [...CUSTOMER_FIELDS, ...VENDOR_FIELDS];

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    const whitespaceOnly = fields.find(
      (field) => !field.startsWith("password") && !values[field]?.trim(),
    );
    if (whitespaceOnly) {
      setError(`${TITLES[whitespaceOnly]} is required.`);
      (event.currentTarget.elements.namedItem(whitespaceOnly) as HTMLElement | null)?.focus();
      return;
    }
    if (values["password"] !== values["password_confirmation"]) {
      setError("Passwords do not match.");
      (
        event.currentTarget.elements.namedItem("password_confirmation") as HTMLElement | null
      )?.focus();
      return;
    }
    setBusy(true);
    const payload = Object.fromEntries(
      fields.map((field) => [field, values[field] || ""]),
    ) as ApiRecord;
    try {
      const response = (await (type === "customer"
        ? authApi.register(payload)
        : authApi.registerVendor(payload))) as ApiRecord;
      if (type === "customer" && response?.token) {
        setToken(response.token, "website");
        await navigate({ to: "/" });
        return;
      }
      setMessage(
        type === "vendor"
          ? "Your vendor application was sent. The API will return approval status."
          : String(response?.message || "Your account was created. Sign in to continue."),
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not create account");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-hero px-4 py-8">
      <section className="w-full max-w-2xl rounded-3xl bg-card p-6 shadow-lift sm:p-9">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-sm font-bold text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to sign in
        </Link>
        <div className="mb-6 mt-8">
          <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
            <UserRoundPlus className="size-5" />
          </span>
          <h1 className="text-3xl font-extrabold">Create an account</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your details are submitted to the marketplace API.
          </p>
        </div>
        <div className="mb-5 grid grid-cols-2 rounded-xl bg-muted p-1">
          <button
            type="button"
            onClick={() => setType("customer")}
            className={`rounded-lg px-3 py-2.5 text-sm font-bold ${type === "customer" ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`}
          >
            Customer
          </button>
          <button
            type="button"
            onClick={() => setType("vendor")}
            className={`rounded-lg px-3 py-2.5 text-sm font-bold ${type === "vendor" ? "bg-card text-primary shadow-card" : "text-muted-foreground"}`}
          >
            Vendor
          </button>
        </div>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => (
            <label
              key={field}
              className={`block space-y-1.5 text-sm font-bold ${field === "address_line" ? "sm:col-span-2" : ""}`}
            >
              {TITLES[field]} <RequiredMark />
              <input
                name={field}
                required
                type={
                  field.startsWith("password") ? "password" : field === "email" ? "email" : "text"
                }
                autoComplete={field === "password" ? "new-password" : undefined}
                value={values[field] || ""}
                onChange={(event) =>
                  setValues((current) => ({ ...current, [field]: event.target.value }))
                }
                className="h-11 w-full rounded-xl border border-input bg-background px-3 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </label>
          ))}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive sm:col-span-2"
            >
              {error}
            </p>
          )}
          {message && (
            <p
              role="status"
              className="rounded-xl border border-success/30 bg-success-soft p-3 text-sm sm:col-span-2"
            >
              {message}
            </p>
          )}
          <Button
            type="submit"
            variant="brand"
            size="xl"
            disabled={busy}
            className="w-full sm:col-span-2"
          >
            {busy && <Loader2 className="animate-spin" />}
            {busy
              ? "Submitting…"
              : type === "vendor"
                ? "Submit vendor application"
                : "Create account"}
          </Button>
        </form>
      </section>
    </main>
  );
}
