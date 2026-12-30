import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { authApi } from "@/lib/api";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — SDM cart" }] }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const response = (await authApi.forgotPassword(email.trim())) as { message?: string };
      setMessage(
        response?.message ||
          "If the email belongs to an account, password reset instructions have been sent.",
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not request a password reset");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="grid min-h-screen place-items-center bg-hero px-4 py-10">
      <section className="w-full max-w-md rounded-3xl bg-card p-6 shadow-lift sm:p-9">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-sm font-bold text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-4" /> Back to sign in
        </Link>
        <div className="mb-6 mt-8">
          <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
            <Mail className="size-5" />
          </span>
          <h1 className="text-3xl font-extrabold">Forgot password?</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enter the email connected to your account and we’ll request a reset through the
            marketplace API.
          </p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block space-y-2 text-sm font-bold">
            Email address <RequiredMark />
            <input
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12 w-full rounded-xl border border-input bg-background px-4 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>
          {message && (
            <p
              role="status"
              className="rounded-xl border border-success/30 bg-success-soft p-3 text-sm text-foreground"
            >
              {message}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
            >
              {error}
            </p>
          )}
          <Button variant="brand" size="xl" disabled={busy} className="w-full">
            {busy ? "Sending…" : "Send reset instructions"}
          </Button>
        </form>
      </section>
    </main>
  );
}
