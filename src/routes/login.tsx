import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Heart,
  LockKeyhole,
  PackageCheck,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { RequiredMark } from "@/components/ui/required-mark";
import { authApi, setToken } from "@/lib/api";

export type LoginPanel = "website" | "vendor" | "admin";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — SDM cart" },
      { name: "description", content: "Sign in to your SDM cart account." },
    ],
  }),
  component: () => <LoginPage panel="website" />,
});

export function LoginPage({ panel }: { panel: LoginPanel }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const session = await authApi.login(email.trim(), password, panel);
      const expectedRole =
        panel === "admin"
          ? ["admin", "super_admin"]
          : panel === "vendor"
            ? ["vendor"]
            : ["customer"];
      if (!session?.token || !session.user || !expectedRole.includes(String(session.user.role))) {
        throw new Error("The API returned an account that cannot use this sign-in page.");
      }
      setToken(session.token, panel);
      if (panel === "admin")
        await navigate({ to: "/admin/$section", params: { section: "dashboard" } });
      else if (panel === "vendor")
        await navigate({ to: "/vendor/$section", params: { section: "dashboard" } });
      else await navigate({ to: "/" });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-screen bg-hero p-4 sm:p-6 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-3xl sm:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.05fr_0.95fr]">
        <section className="relative hidden flex-col justify-between overflow-hidden px-6 py-7 text-primary-foreground sm:px-10 sm:py-9 lg:flex lg:px-12 lg:py-10">
          <div className="hero-pattern pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="SDM cart home">
              <span className="grid size-11 place-items-center rounded-full bg-card text-xl font-extrabold text-primary shadow-brand">
                S
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight text-primary-foreground">
                SDM <span className="text-marigold">cart</span>
              </span>
            </Link>
          </div>

          <div className="relative z-10 grid items-center gap-4 py-10 sm:gap-6 lg:grid-cols-[1fr_0.9fr] lg:py-8">
            <div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.05] sm:text-5xl">
                Welcome back to
                <br />
                SDM <span className="text-marigold">cart</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/85">
                Sign in to browse marketplace products, save your wishlist, and shop with your
                account.
              </p>
              <ul className="mt-7 space-y-3 text-sm font-semibold sm:text-base">
                {[
                  "Browse live marketplace products",
                  "Save products to your wishlist",
                  "Manage your cart and checkout",
                ].map((label) => (
                  <li key={label} className="flex items-center gap-3">
                    <span className="grid size-6 place-items-center rounded-full bg-card text-primary">
                      <Check className="size-4" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mx-auto grid aspect-square w-full max-w-[19rem] place-items-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10 shadow-lift backdrop-blur-sm">
              <div className="absolute inset-[12%] rounded-full border border-primary-foreground/20" />
              <div className="absolute left-[12%] top-[15%] grid size-14 place-items-center rounded-2xl bg-marigold text-marigold-foreground shadow-lift">
                <ShoppingBag className="size-7" />
              </div>
              <div className="absolute right-[11%] top-[25%] grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-lift">
                <Heart className="size-6" />
              </div>
              <div className="absolute bottom-[14%] right-[16%] grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lift">
                <PackageCheck className="size-7" />
              </div>
              <div className="grid size-32 place-items-center rounded-[2rem] bg-card text-primary shadow-lift sm:size-36">
                <ShoppingCart className="size-16" />
              </div>
              <span className="absolute bottom-[10%] left-[9%] rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-2 text-xs font-bold backdrop-blur-sm">
                Marketplace catalog
              </span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { icon: ShoppingBag, label: "Products" },
              { icon: Heart, label: "Wishlist" },
              { icon: PackageCheck, label: "Checkout" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 text-center text-xs font-bold backdrop-blur-sm sm:text-sm"
              >
                <Icon className="size-5" />
                {label}
              </div>
            ))}
          </div>
        </section>

        <section className="flex items-center justify-center bg-card px-5 py-8 sm:px-9 lg:px-12">
          <div className="w-full max-w-md">
            <div className="mb-7 text-center">
              <h2 className="font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                {panel === "admin"
                  ? "Admin sign in"
                  : panel === "vendor"
                    ? "Vendor sign in"
                    : "Sign in to your account"}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                {panel === "admin"
                  ? "Sign in to manage marketplace operations."
                  : panel === "vendor"
                    ? "Sign in to manage your approved store."
                    : "Access your orders, wishlist, and more."}
              </p>
            </div>
            <form onSubmit={submit} className="space-y-5">
              <label className="block space-y-2 text-sm font-bold text-foreground">
                Email address <RequiredMark />
                <span className="relative block">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                    @
                  </span>
                  <input
                    required
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email address"
                    className="h-14 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm font-normal outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </span>
              </label>
              <label className="block space-y-2 text-sm font-bold text-foreground">
                Password <RequiredMark />
                <span className="relative block">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="h-14 w-full rounded-xl border border-input bg-background pl-12 pr-12 text-sm font-normal outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                  </button>
                </span>
              </label>
              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-sm font-bold text-primary hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                >
                  {error}
                </p>
              )}
              <Button
                type="submit"
                variant="brand"
                size="xl"
                disabled={busy}
                className="h-14 w-full rounded-xl text-base"
              >
                {busy ? (
                  "Signing in…"
                ) : (
                  <>
                    Sign in <ArrowRight className="ml-2 size-5" />
                  </>
                )}
              </Button>
            </form>
            <div className="my-7 border-t border-border" />
            {panel === "website" && (
              <p className="text-center text-sm font-medium text-muted-foreground">
                Don’t have an account?{" "}
                <Link
                  to="/register"
                  search={{ type: "customer" }}
                  className="ml-1 font-extrabold text-primary hover:underline"
                >
                  Sign up
                </Link>
              </p>
            )}
            {panel === "vendor" && (
              <p className="text-center text-sm font-medium text-muted-foreground">
                Need a vendor account?{" "}
                <Link
                  to="/register"
                  search={{ type: "vendor" }}
                  className="ml-1 font-extrabold text-primary hover:underline"
                >
                  Apply here
                </Link>
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
