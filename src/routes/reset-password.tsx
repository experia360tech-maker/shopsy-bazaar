import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, KeyRound } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { authApi } from "@/lib/api";

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search["token"] === "string" ? search["token"] : "",
    email: typeof search["email"] === "string" ? search["email"] : "",
  }),
  head: () => ({ meta: [{ title: "Choose a new password — SDM cart" }] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { token, email } = Route.useSearch();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timeout = window.setTimeout(() => void navigate({ to: "/login" }), 1200);
    return () => window.clearTimeout(timeout);
  }, [done, navigate]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!token || !email) {
      setError("This reset link is missing its API token or email. Request a new reset email.");
      return;
    }
    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await authApi.resetPassword({ token, email, password, password_confirmation: confirmation });
      setDone(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not reset the password.");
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
          <ArrowLeft className="size-4" />
          Back to sign in
        </Link>
        <div className="mb-6 mt-8">
          <span className="mb-4 grid size-11 place-items-center rounded-xl bg-primary-soft text-primary">
            <KeyRound className="size-5" />
          </span>
          <h1 className="text-3xl font-extrabold">Choose a new password</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The API validates the reset token and updates your password.
          </p>
          {email && <p className="mt-2 text-sm font-semibold">{email}</p>}
        </div>
        <form onSubmit={submit} className="space-y-4">
          <label className="block space-y-2 text-sm font-bold">
            New password <RequiredMark />
            <input
              required
              minLength={8}
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 w-full rounded-xl border border-input bg-background px-4 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>
          <label className="block space-y-2 text-sm font-bold">
            Confirm new password <RequiredMark />
            <input
              required
              minLength={8}
              type="password"
              autoComplete="new-password"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              className="h-12 w-full rounded-xl border border-input bg-background px-4 font-normal outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>
          {error && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive"
            >
              {error}
            </p>
          )}
          {done && (
            <p
              role="status"
              className="rounded-xl border border-success/30 bg-success-soft p-3 text-sm"
            >
              Password reset completed. Returning to sign in…
            </p>
          )}
          <Button variant="brand" size="xl" disabled={busy || done} className="w-full">
            {busy ? "Saving…" : "Save new password"}
          </Button>
        </form>
      </section>
    </main>
  );
}
