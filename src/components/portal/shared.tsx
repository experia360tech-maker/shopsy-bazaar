import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowDownUp,
  ArrowLeft,
  ArrowUp,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { api, clearToken, getToken, type ApiRecord } from "@/lib/api";

export type PortalPanel = "admin" | "vendor";
export type PortalUser = ApiRecord & {
  id?: number;
  email?: string;
  first_name?: string;
  last_name?: string;
  name?: string;
  full_name?: string;
  role?: string;
  vendor_profile?: ApiRecord;
};
export type PortalState = {
  user: PortalUser | null;
  panel: PortalPanel;
  busy: boolean;
  error: string;
  retry: () => void;
};
const PortalContext = createContext<PortalState | null>(null);
export const usePortal = () => {
  const value = useContext(PortalContext);
  if (!value) throw new Error("Portal components must be rendered inside PortalFrame.");
  return value;
};

export function dataOf(value: ApiRecord): ApiRecord {
  if (value && typeof value === "object" && "data" in value && value.data != null)
    return value.data;
  return value;
}
export function rowsOf(value: ApiRecord): ApiRecord[] {
  const data = dataOf(value);
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(value?.data?.data)) return value.data.data;
  return [];
}
export function pageInfo(value: ApiRecord) {
  const data = dataOf(value);
  const meta = data?.meta || value?.meta || {};
  return {
    page: Number(meta.current_page ?? meta.page ?? data?.current_page ?? 1),
    pages: Number(meta.last_page ?? meta.pages ?? data?.last_page ?? 1),
    total: Number(meta.total ?? data?.total ?? rowsOf(value).length),
    perPage: Number(meta.per_page ?? 15),
  };
}
export function money(value: unknown, currency = "INR") {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return "—";
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return String(amount);
  }
}
export const dateLabel = (value: unknown) =>
  value
    ? new Date(String(value)).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";
export const statusText = (value: unknown) => String(value ?? "unknown").replaceAll("_", " ");
export function errorText(error: unknown) {
  if (error && typeof error === "object" && "fields" in error) {
    const fields = (error as ApiRecord).fields as Record<string, string[]>;
    const first = Object.values(fields || {}).flat()[0];
    if (first) return first;
  }
  return error instanceof Error ? error.message : "Something went wrong. Please try again.";
}

export function useLiveData<T>(loader: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const hasData = useRef(false);
  const lastRevalidation = useRef(0);
  hasData.current = data !== null;
  useEffect(() => {
    let current = true;
    setLoading(!hasData.current);
    setError("");
    loader()
      .then((result) => {
        if (current) setData(result);
      })
      .catch((cause) => {
        if (current) setError(errorText(cause));
      })
      .finally(() => {
        if (current) setLoading(false);
      });
    return () => {
      current = false;
    };
    // `deps` is the caller's query key. Loader identity is intentionally excluded.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version]);

  useEffect(() => {
    const revalidate = () => {
      if (document.visibilityState === "hidden") return;
      const now = Date.now();
      if (now - lastRevalidation.current < 15_000) return;
      lastRevalidation.current = now;
      setVersion((current) => current + 1);
    };
    window.addEventListener("focus", revalidate);
    window.addEventListener("online", revalidate);
    return () => {
      window.removeEventListener("focus", revalidate);
      window.removeEventListener("online", revalidate);
    };
  }, []);
  return { data, loading, error, reload: () => setVersion((x) => x + 1), setData };
}

export const cardClass = "rounded-2xl border border-border bg-card p-5 shadow-card";
export function LoadingBlock({ label = "Loading marketplace data…" }: { label?: string }) {
  return (
    <div className={cardClass} role="status">
      <div className="mb-3 h-4 w-40 animate-pulse rounded bg-muted" />
      <div className="h-24 animate-pulse rounded-xl bg-muted" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
export function ErrorBlock({ message, retry }: { message: string; retry?: () => void }) {
  return (
    <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5" role="alert">
      <p className="font-semibold text-destructive">{message}</p>
      {retry && (
        <Button variant="outline" className="mt-3" onClick={retry}>
          Try again
        </Button>
      )}
    </div>
  );
}
export function EmptyBlock({
  children = "No records returned by the API.",
}: {
  children?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
      {children}
    </div>
  );
}
export function StatusBadge({ value }: { value: unknown }) {
  const text = statusText(value);
  const good = ["active", "approved", "published", "delivered", "paid"].includes(
    String(value).toLowerCase(),
  );
  const danger = ["rejected", "cancelled", "hidden", "blocked", "failed"].includes(
    String(value).toLowerCase(),
  );
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${good ? "bg-primary/10 text-primary" : danger ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`}
    >
      {text}
    </span>
  );
}
export function DataTable({
  columns,
  rows,
  empty = "No records returned by the API.",
}: {
  columns: { key: string; label: string; render?: (row: ApiRecord) => ReactNode }[];
  rows: ApiRecord[];
  empty?: string;
}) {
  const [sort, setSort] = useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  if (!rows.length) return <EmptyBlock>{empty}</EmptyBlock>;
  const sortedRows = sort
    ? [...rows].sort((left, right) => {
        const a = left[sort.key];
        const b = right[sort.key];
        const numericA = Number(a);
        const numericB = Number(b);
        const result =
          a == null || b == null
            ? String(a ?? "").localeCompare(String(b ?? ""))
            : Number.isFinite(numericA) && Number.isFinite(numericB)
              ? numericA - numericB
              : String(a).localeCompare(String(b), undefined, {
                  numeric: true,
                  sensitivity: "base",
                });
        return sort.direction === "asc" ? result : -result;
      })
    : rows;
  return (
    <>
      <div className="space-y-3 lg:hidden">
        {sortedRows.map((row, index) => (
          <article
            key={String(row.id ?? row.uuid ?? index)}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <dl className="divide-y divide-border">
              {columns.map((col) => (
                <div
                  key={col.key}
                  className="grid grid-cols-[minmax(5rem,0.7fr)_minmax(0,1.3fr)] gap-3 px-3 py-2.5 text-sm"
                >
                  <dt className="font-semibold text-muted-foreground">{col.label}</dt>
                  <dd className="min-w-0 break-words text-foreground">
                    {col.render ? col.render(row) : String(row[col.key] ?? "—")}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <div className="hidden overflow-x-auto rounded-xl border border-border lg:block">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className="px-4 py-3"
                  aria-sort={
                    sort?.key === col.key
                      ? sort.direction === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-left hover:text-foreground"
                    onClick={() =>
                      setSort((current) =>
                        current?.key === col.key
                          ? {
                              key: col.key,
                              direction: current.direction === "asc" ? "desc" : "asc",
                            }
                          : { key: col.key, direction: "asc" },
                      )
                    }
                  >
                    {col.label}
                    {sort?.key === col.key ? (
                      sort.direction === "asc" ? (
                        <ArrowUp className="size-3" />
                      ) : (
                        <ArrowDown className="size-3" />
                      )
                    ) : (
                      <ArrowDownUp className="size-3 opacity-50" />
                    )}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedRows.map((row, index) => (
              <tr key={String(row.id ?? row.uuid ?? index)} className="align-top">
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    {col.render ? col.render(row) : String(row[col.key] ?? "—")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
export function Pager({ value, onPage }: { value: ApiRecord; onPage: (page: number) => void }) {
  const info = pageInfo(value);
  if (info.pages <= 1) return null;
  return (
    <div className="flex flex-col items-start gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
      <span>
        Page {info.page} of {info.pages} · {info.total} records
      </span>
      <div className="flex w-full gap-2 sm:w-auto">
        <Button
          size="sm"
          variant="outline"
          className="flex-1 sm:flex-none"
          disabled={info.page <= 1}
          onClick={() => onPage(info.page - 1)}
        >
          Previous
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1 sm:flex-none"
          disabled={info.page >= info.pages}
          onClick={() => onPage(info.page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}

export function PortalFrame({
  panel,
  section,
  children,
  nav,
}: {
  panel: PortalPanel;
  section: string;
  children: ReactNode;
  nav: { id: string; label: string; icon?: ReactNode }[];
}) {
  const navigate = useNavigate();
  const [state, setState] = useState<{ user: PortalUser | null; busy: boolean; error: string }>({
    user: null,
    busy: true,
    error: "",
  });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const token = getToken(panel);
    if (!token) {
      void navigate({ to: panel === "admin" ? "/admin" : "/vendor" });
      return;
    }
    let current = true;
    setState({ user: null, busy: true, error: "" });
    api<ApiRecord>("/auth/me", { token })
      .then((response) => {
        const user = dataOf(response) as PortalUser;
        const roleOk =
          panel === "admin"
            ? ["admin", "super_admin"].includes(String(user?.role))
            : user?.role === "vendor";
        if (!roleOk)
          throw Object.assign(new Error("This account does not have access to this portal."), {
            status: 403,
          });
        if (panel === "vendor" && user?.vendor_profile?.status !== "approved") {
          setState({ user, busy: false, error: "" });
          return;
        }
        setState({ user, busy: false, error: "" });
      })
      .catch((cause) => {
        if (!current) return;
        const status = Number((cause as ApiRecord)?.status || 0);
        if (status === 401 || status === 403) {
          clearToken(panel);
          void navigate({ to: panel === "admin" ? "/admin" : "/vendor" });
          return;
        }
        setState({ user: null, busy: false, error: errorText(cause) });
      });
    return () => {
      current = false;
    };
  }, [panel, navigate, attempt]);
  const value = useMemo<PortalState>(
    () => ({ ...state, panel, retry: () => setAttempt((v) => v + 1) }),
    [state, panel],
  );

  const logout = async () => {
    try {
      const token = getToken(panel);
      if (token) await api("/auth/logout", { method: "POST", token });
    } catch {
      /* Clear the local session even when the service cannot be reached. */
    } finally {
      clearToken(panel);
      await navigate({ to: panel === "admin" ? "/admin" : "/vendor" });
    }
  };
  const title = panel === "admin" ? "Admin portal" : "Vendor portal";
  if (state.busy)
    return (
      <main className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-7xl">
          <LoadingBlock label="Restoring your secure session…" />
        </div>
      </main>
    );
  if (state.error)
    return (
      <main className="min-h-screen bg-background p-6">
        <div className="mx-auto max-w-2xl space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="size-4" />
            Storefront
          </Link>
          <ErrorBlock message={state.error} retry={value.retry} />
        </div>
      </main>
    );
  if (panel === "vendor" && state.user?.vendor_profile?.status !== "approved") {
    const status = String(state.user?.vendor_profile?.status || "pending");
    return (
      <main className="min-h-screen bg-background p-4 sm:p-8">
        <section className={`${cardClass} mx-auto mt-12 max-w-xl space-y-4`}>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowLeft className="size-4" />
            Storefront
          </Link>
          <div>
            <StatusBadge value={status} />
            <h1 className="mt-3 font-display text-2xl font-extrabold">
              {status === "rejected" ? "Application needs attention" : "Vendor application pending"}
            </h1>
            <p className="mt-2 text-muted-foreground">
              Vendor dashboard access is available after the backend marks your application
              approved.
            </p>
            {state.user?.vendor_profile?.rejection_reason && (
              <p className="mt-3 rounded-xl bg-muted p-3 text-sm">
                Reason: {state.user.vendor_profile.rejection_reason}
              </p>
            )}
          </div>
          <Button variant="outline" onClick={() => void logout()}>
            <LogOut className="mr-2 size-4" />
            Sign out
          </Button>
        </section>
      </main>
    );
  }
  const active = nav.find((item) => item.id === section) || { id: section, label: section };
  return (
    <PortalContext.Provider value={value}>
      <div className="min-h-screen bg-background text-foreground">
        <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 sm:px-6">
            <Button
              className="lg:hidden"
              size="icon"
              variant="ghost"
              aria-label="Open navigation"
              onClick={() => setMobileOpen((x) => !x)}
            >
              {mobileOpen ? <X /> : <Menu />}
            </Button>
            <Link to="/" className="flex items-center gap-2" aria-label="Back to storefront">
              <span className="grid size-9 place-items-center rounded-xl bg-hero font-display font-black text-primary-foreground shadow-brand">
                S
              </span>
              <span className="hidden font-display text-lg font-extrabold sm:inline">
                SDM <span className="text-marigold-deep">cart</span>
              </span>
            </Link>
            <span className="hidden h-6 w-px bg-border sm:block" />
            <span className="text-sm font-bold">{title}</span>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-right sm:block">
                <span className="block text-sm font-bold">
                  {state.user?.full_name ||
                    state.user?.name ||
                    [state.user?.first_name, state.user?.last_name].filter(Boolean).join(" ") ||
                    title}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {state.user?.email || "Connected account"}
                </span>
              </span>
              <Button size="sm" variant="outline" onClick={() => void logout()}>
                <LogOut className="mr-2 size-4" />
                Sign out
              </Button>
            </div>
          </div>
        </header>
        <div className="mx-auto flex max-w-[1600px]">
          {mobileOpen && (
            <button
              aria-label="Close navigation overlay"
              className="fixed inset-16 z-30 bg-foreground/20 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
          )}
          <aside
            className={`${mobileOpen ? "translate-x-0" : "-translate-x-full"} fixed bottom-0 left-0 top-16 z-40 w-64 border-r border-border bg-card p-3 transition-transform lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0`}
          >
            <div className="mb-3 px-3 pt-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Workspace
            </div>
            <nav className="space-y-1" aria-label={`${title} navigation`}>
              {nav.map((item) => (
                <Link
                  key={item.id}
                  to={`/${panel}/${item.id}` as "/admin/$section"}
                  params={{ section: item.id }}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${active.id === item.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`}
                >
                  {item.icon || <Activity className="size-4" />}
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Link to="/" className="hover:text-primary">
                    Storefront
                  </Link>
                  <span>/</span>
                  <span>{title}</span>
                  <span>/</span>
                  <span className="capitalize">{statusText(active.label)}</span>
                </div>
                <h1 className="font-display text-2xl font-extrabold sm:text-3xl">{active.label}</h1>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <UserRound className="size-4" />
                {state.user?.email}
              </div>
            </div>
            {children}
          </main>
        </div>
      </div>
    </PortalContext.Provider>
  );
}
