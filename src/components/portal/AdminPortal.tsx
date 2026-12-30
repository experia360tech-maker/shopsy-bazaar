import { useMemo, useState, type FormEvent } from "react";
import {
  BarChart3,
  ClipboardList,
  FolderTree,
  Gauge,
  MessageSquare,
  PackageCheck,
  Settings,
  ShoppingCart,
  Store,
  TicketPercent,
  UserRound,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adminApi, authApi, customerApi, type ApiRecord } from "@/lib/api";
import {
  cardClass,
  DataTable,
  dataOf,
  dateLabel,
  errorText,
  EmptyBlock,
  ErrorBlock,
  money,
  Pager,
  PortalFrame,
  rowsOf,
  StatusBadge,
  useLiveData,
} from "@/components/portal/shared";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: <Gauge className="size-4" /> },
  { id: "vendors", label: "Vendors", icon: <Store className="size-4" /> },
  { id: "products", label: "Products", icon: <PackageCheck className="size-4" /> },
  { id: "categories", label: "Categories", icon: <FolderTree className="size-4" /> },
  { id: "coupons", label: "Coupons", icon: <TicketPercent className="size-4" /> },
  { id: "customers", label: "Customers", icon: <Users className="size-4" /> },
  { id: "orders", label: "Orders", icon: <ShoppingCart className="size-4" /> },
  { id: "returns", label: "Returns & refunds", icon: <ClipboardList className="size-4" /> },
  { id: "reviews", label: "Reviews", icon: <MessageSquare className="size-4" /> },
  { id: "reports", label: "Reports", icon: <BarChart3 className="size-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="size-4" /> },
  { id: "profile", label: "Profile", icon: <UserRound className="size-4" /> },
];
const ctl =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";
const labelClass = "grid gap-1.5 text-sm font-semibold";
const formGrid = "grid gap-4 sm:grid-cols-2";
const unwrap = (x: ApiRecord) => dataOf(x);
const idOf = (x: ApiRecord) => Number(x.id);
function ActionError({ message }: { message: string }) {
  return message ? (
    <p role="alert" className="rounded-lg bg-destructive/5 p-3 text-sm text-destructive">
      {message}
    </p>
  ) : null;
}
function Field({
  label,
  children,
  required = false,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className={labelClass}>
      {label}
      {required && <span className="sr-only"> required</span>}
      {required && (
        <span aria-hidden className="text-primary">
          *
        </span>
      )}
      {children}
    </label>
  );
}
function SectionCard({
  title,
  actions,
  children,
}: {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className={`${cardClass} space-y-4`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-extrabold">{title}</h2>
        {actions}
      </div>
      {children}
    </section>
  );
}
function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const run = async <T,>(operation: () => Promise<T>) => {
    setBusy(true);
    setError("");
    try {
      return await operation();
    } catch (cause) {
      setError(errorText(cause));
      return undefined;
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run, setError };
}
function usePaged(page: number, params: ApiRecord = {}) {
  return { page, query: { ...params, page, per_page: 20 } };
}
function usePagedResource(loader: (params: ApiRecord) => Promise<ApiRecord>, params: ApiRecord) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const p = usePaged(page, { ...params, search: query });
  const resource = useLiveData(() => loader(p.query), [page, query, ...Object.values(params)]);
  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    setQuery(search.trim());
    setPage(1);
  };
  return { ...resource, page, setPage, search, setSearch, submitSearch, response: resource.data };
}
function SearchBox({
  search,
  setSearch,
  submit,
}: {
  search: string;
  setSearch: (x: string) => void;
  submit: (event: FormEvent) => void;
}) {
  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input
        aria-label="Search records"
        placeholder="Search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <Button variant="outline">Search</Button>
    </form>
  );
}
function ResourceState({
  loading,
  error,
  retry,
  empty,
  children,
}: {
  loading: boolean;
  error: string;
  retry: () => void;
  empty?: boolean;
  children: React.ReactNode;
}) {
  if (loading)
    return (
      <div className="h-28 animate-pulse rounded-xl bg-muted" role="status">
        <span className="sr-only">Loading API records…</span>
      </div>
    );
  if (error) return <ErrorBlock message={error} retry={retry} />;
  if (empty) return <EmptyBlock />;
  return children;
}

export function AdminPortal({ section }: { section: string }) {
  const content =
    section === "dashboard" ? (
      <AdminDashboard />
    ) : section === "vendors" ? (
      <Vendors />
    ) : section === "products" ? (
      <Products />
    ) : section === "categories" ? (
      <Categories />
    ) : section === "coupons" ? (
      <Coupons />
    ) : section === "customers" ? (
      <Customers />
    ) : section === "orders" ? (
      <Orders />
    ) : section === "returns" ? (
      <Returns />
    ) : section === "reviews" ? (
      <Reviews />
    ) : section === "reports" ? (
      <Reports />
    ) : section === "settings" ? (
      <SettingsPanel />
    ) : section === "profile" ? (
      <ProfilePanel />
    ) : (
      <EmptyBlock>That admin section is not available.</EmptyBlock>
    );
  return (
    <PortalFrame panel="admin" section={section} nav={NAV}>
      {content}
    </PortalFrame>
  );
}

function DateRange({
  value,
  setValue,
  from,
  setFrom,
  to,
  setTo,
}: {
  value: string;
  setValue: (value: string) => void;
  from: string;
  setFrom: (value: string) => void;
  to: string;
  setTo: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <Field label="Date range">
        <select className={ctl} value={value} onChange={(event) => setValue(event.target.value)}>
          {["today", "yesterday", "7d", "30d", "90d", "custom"].map((item) => (
            <option key={item} value={item}>
              {item.replaceAll("_", " ")}
            </option>
          ))}
        </select>
      </Field>
      {value === "custom" && (
        <>
          <Field label="From">
            <input
              className={ctl}
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </Field>
          <Field label="To">
            <input className={ctl} type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          </Field>
          <span className="text-xs text-muted-foreground">Up to 366 days.</span>
        </>
      )}
    </div>
  );
}
function flattenMetrics(
  source: ApiRecord,
  prefix = "",
): { label: string; value: unknown; key: string }[] {
  const result: { label: string; value: unknown; key: string }[] = [];
  if (!source || typeof source !== "object") return result;
  for (const [key, value] of Object.entries(source)) {
    if (value == null) continue;
    if (
      typeof value === "number" ||
      (typeof value === "string" &&
        value.trim() &&
        Number.isFinite(Number(value)) &&
        !/id$/i.test(key))
    )
      result.push({ key: `${prefix}${key}`, label: key.replaceAll("_", " "), value });
    else if (value && typeof value === "object" && !Array.isArray(value) && prefix === "")
      result.push(...flattenMetrics(value as ApiRecord, `${key} · `));
  }
  return result;
}
function AdminDashboard() {
  const [range, setRange] = useState("7d");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const params = range === "custom" ? { range, from, to } : { range };
  const resource = useLiveData(
    () =>
      range === "custom" && (!from || !to) ? Promise.resolve(null) : adminApi.dashboard(params),
    [range, from, to],
  );
  const data = resource.data ? unwrap(resource.data) : null;
  const metrics = data ? flattenMetrics(data) : [];
  const trend =
    data?.daily_sales ?? data?.sales_over_time ?? data?.sales_trend ?? data?.chart_data ?? [];
  const chartRows = Array.isArray(trend)
    ? trend.map((row: ApiRecord) => ({
        date: String(row.date ?? row.label ?? ""),
        value: Number(row.revenue ?? row.sales ?? row.subtotal ?? row.value ?? 0),
      }))
    : [];
  const activity = data?.recent_activity ?? data?.activity ?? [];
  return (
    <div className="space-y-5">
      <SectionCard
        title="Marketplace overview"
        actions={
          <DateRange
            value={range}
            setValue={setRange}
            from={from}
            setFrom={setFrom}
            to={to}
            setTo={setTo}
          />
        }
      >
        {resource.loading ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="h-28 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : resource.error ? (
          <ErrorBlock message={resource.error} retry={resource.reload} />
        ) : range === "custom" && (!from || !to) ? (
          <p className="text-sm text-muted-foreground">Choose both dates to load this range.</p>
        ) : metrics.length ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((item) => (
              <div key={item.key} className="rounded-xl border border-border bg-background p-4">
                <div className="text-xs font-bold capitalize text-muted-foreground">
                  {item.label}
                </div>
                <div className="mt-2 text-2xl font-extrabold">
                  {/amount|revenue|sales|subtotal|refund/i.test(item.label)
                    ? money(item.value, String(data.currency || "INR"))
                    : Number(item.value).toLocaleString("en-IN")}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyBlock>No dashboard metrics were returned by the API.</EmptyBlock>
        )}
      </SectionCard>
      {!resource.loading && !resource.error && chartRows.length > 0 && (
        <SectionCard title="Sales analytics">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartRows}>
                <defs>
                  <linearGradient id="shopsy-sales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => money(value, String(data.currency || "INR"))} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="url(#shopsy-sales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      )}
      {!resource.loading && !resource.error && Array.isArray(activity) && activity.length > 0 && (
        <SectionCard title="Recent activity">
          <DataTable
            rows={activity}
            columns={Object.keys(activity[0])
              .filter(
                (key: string) => typeof activity[0][key] !== "object" || activity[0][key] === null,
              )
              .map((key: string) => ({
                key,
                label: key.replaceAll("_", " "),
                render: (row: ApiRecord) =>
                  key.endsWith("_at") ? dateLabel(row[key]) : String(row[key] ?? "—"),
              }))}
          />
        </SectionCard>
      )}
    </div>
  );
}

function Vendors() {
  const [status, setStatus] = useState("pending");
  const resource = usePagedResource((params) => adminApi.vendors(params), { status });
  const [selected, setSelected] = useState<number | null>(null);
  const detail = useLiveData(
    () => (selected ? adminApi.vendor(selected) : Promise.resolve(null)),
    [selected],
  );
  const [reason, setReason] = useState("");
  const [rejecting, setRejecting] = useState(false);
  const action = useAction();
  const decide = async (approve: boolean) => {
    if (!selected) return;
    const done = await action.run(() =>
      approve ? adminApi.approveVendor(selected) : adminApi.rejectVendor(selected, reason.trim()),
    );
    if (done !== undefined) {
      setRejecting(false);
      setReason("");
      resource.reload();
      detail.reload();
    }
  };
  const rows = rowsOf(resource.data);
  return (
    <div className="space-y-5">
      <SectionCard
        title="Vendor applications"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Application status">
              <select
                className={ctl}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  resource.setPage(1);
                }}
              >
                {["pending", "approved", "rejected"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <SearchBox
              search={resource.search}
              setSearch={resource.setSearch}
              submit={resource.submitSearch}
            />
          </div>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              { key: "business_name", label: "Business" },
              {
                key: "user",
                label: "Contact",
                render: (row) => (
                  <>
                    {row.user?.full_name || row.full_name || "—"}
                    <br />
                    <span className="text-xs text-muted-foreground">
                      {row.user?.email || row.email || "—"}
                    </span>
                  </>
                ),
              },
              {
                key: "city",
                label: "Location",
                render: (row) => (
                  <>
                    {row.city || "—"}, {row.state || "—"}
                  </>
                ),
              },
              {
                key: "status",
                label: "Status",
                render: (row) => <StatusBadge value={row.status} />,
              },
              {
                key: "id",
                label: "Actions",
                render: (row) => (
                  <Button size="sm" variant="outline" onClick={() => setSelected(idOf(row))}>
                    Details / review
                  </Button>
                ),
              },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {selected && (
        <SectionCard
          title="Vendor application details"
          actions={
            <Button
              variant="ghost"
              onClick={() => {
                setSelected(null);
                setRejecting(false);
              }}
            >
              Close
            </Button>
          }
        >
          {detail.loading ? (
            <div className="h-20 animate-pulse rounded-xl bg-muted" />
          ) : detail.error ? (
            <ErrorBlock message={detail.error} retry={detail.reload} />
          ) : (
            detail.data &&
            (() => {
              const v = unwrap(detail.data);
              return (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["Business name", v.business_name],
                      ["Contact", v.user?.full_name || v.full_name],
                      ["Email", v.user?.email || v.email],
                      ["Business phone", v.business_phone || v.phone],
                      ["Tax number", v.tax_number],
                      [
                        "Address",
                        [v.address_line, v.city, v.state, v.postal_code].filter(Boolean).join(", "),
                      ],
                      ["Status", v.status],
                      ["Applied", dateLabel(v.created_at)],
                    ].map(([label, value]) => (
                      <div key={String(label)} className="rounded-xl bg-muted/40 p-3">
                        <div className="text-xs font-bold capitalize text-muted-foreground">
                          {label}
                        </div>
                        <div className="mt-1 text-sm">{String(value ?? "—")}</div>
                      </div>
                    ))}
                  </div>
                  {v.rejection_reason && (
                    <p className="rounded-xl bg-muted p-3 text-sm">
                      Current rejection reason: {v.rejection_reason}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    <Button
                      disabled={action.busy || v.status === "approved"}
                      onClick={() => void decide(true)}
                    >
                      Approve vendor
                    </Button>
                    <Button
                      disabled={action.busy || v.status === "rejected"}
                      variant="destructive"
                      onClick={() => setRejecting(true)}
                    >
                      Reject application
                    </Button>
                  </div>
                  {rejecting && (
                    <div className="space-y-2 rounded-xl border border-border p-4">
                      <Field label="Reason for rejection">
                        <textarea
                          required
                          minLength={2}
                          maxLength={500}
                          className={`${ctl} h-24 py-2`}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                        />
                      </Field>
                      <p className="text-xs text-muted-foreground">
                        The reason is submitted to the API so it can be shown to the vendor.
                      </p>
                      <div className="flex gap-2">
                        <Button
                          disabled={action.busy || reason.trim().length < 2}
                          variant="destructive"
                          onClick={() => void decide(false)}
                        >
                          Confirm rejection
                        </Button>
                        <Button variant="outline" onClick={() => setRejecting(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </SectionCard>
      )}
    </div>
  );
}

function Products() {
  const [status, setStatus] = useState("pending");
  const resource = usePagedResource((params) => adminApi.products(params), { status });
  const [selected, setSelected] = useState<number | null>(null);
  const detail = useLiveData(
    () => (selected ? adminApi.product(selected) : Promise.resolve(null)),
    [selected],
  );
  const [reason, setReason] = useState("");
  const [rejecting, setRejecting] = useState(false);
  const action = useAction();
  const rows = rowsOf(resource.data);
  const moderate = async (approve: boolean) => {
    if (!selected) return;
    const result = await action.run(() =>
      approve ? adminApi.approveProduct(selected) : adminApi.rejectProduct(selected, reason.trim()),
    );
    if (result !== undefined) {
      resource.reload();
      detail.reload();
      setRejecting(false);
    }
  };
  return (
    <div className="space-y-5">
      <SectionCard
        title="Product approval queue"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Product status">
              <select
                className={ctl}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  resource.setPage(1);
                }}
              >
                {["pending", "approved", "rejected"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <SearchBox
              search={resource.search}
              setSearch={resource.setSearch}
              submit={resource.submitSearch}
            />
          </div>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              {
                key: "image",
                label: "Image",
                render: (row) => {
                  const image = row.image_url || row.image?.url || row.image;
                  return typeof image === "string" && image ? (
                    <img src={image} alt="" className="size-10 rounded-lg object-cover" />
                  ) : (
                    "—"
                  );
                },
              },
              {
                key: "name",
                label: "Product",
                render: (r) => (
                  <>
                    <b>{r.name || "—"}</b>
                    <br />
                    <span className="text-xs text-muted-foreground">SKU {r.sku || "—"}</span>
                  </>
                ),
              },
              {
                key: "vendor",
                label: "Vendor",
                render: (r) => r.vendor?.business_name || r.vendor_name || "—",
              },
              { key: "price", label: "Price", render: (r) => money(r.price) },
              { key: "stock", label: "Stock" },
              { key: "status", label: "Status", render: (r) => <StatusBadge value={r.status} /> },
              {
                key: "rejection_reason",
                label: "Rejection reason",
                render: (r) => r.rejection_reason || "—",
              },
              {
                key: "action",
                label: "Review",
                render: (r) => (
                  <Button size="sm" variant="outline" onClick={() => setSelected(idOf(r))}>
                    Preview
                  </Button>
                ),
              },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {selected && (
        <SectionCard
          title="Product preview"
          actions={
            <Button
              variant="ghost"
              onClick={() => {
                setSelected(null);
                setRejecting(false);
              }}
            >
              Close
            </Button>
          }
        >
          {detail.loading ? (
            <div className="h-24 animate-pulse rounded-xl bg-muted" />
          ) : detail.error ? (
            <ErrorBlock message={detail.error} retry={detail.reload} />
          ) : (
            detail.data &&
            (() => {
              const p = unwrap(detail.data);
              const images = Array.isArray(p.images) ? p.images : [];
              return (
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-[220px_1fr]">
                    {images.length ? (
                      <div className="flex gap-2 overflow-x-auto">
                        {images.map((image: ApiRecord, index: number) => (
                          <img
                            key={image.id || image.url || index}
                            src={image.url || image.path}
                            alt={p.name || "Product"}
                            className="h-40 w-40 rounded-xl border border-border object-cover"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="grid h-40 place-items-center rounded-xl bg-muted text-sm text-muted-foreground">
                        No product images from API
                      </div>
                    )}
                    <div className="grid gap-2 text-sm sm:grid-cols-2">
                      {[
                        ["Name", p.name],
                        ["Vendor", p.vendor?.business_name || p.vendor_name],
                        ["SKU", p.sku],
                        ["Category", p.category?.name || p.category_name],
                        ["Price", money(p.price)],
                        ["Compare-at price", money(p.compare_at_price)],
                        ["Stock", p.stock],
                        ["Status", p.status],
                        [
                          "Size / color",
                          [p.variant_size, p.variant_color].filter(Boolean).join(" / "),
                        ],
                        ["Variant group", p.variant_group],
                      ].map(([k, v]) => (
                        <div key={String(k)} className="rounded-lg bg-muted/40 p-2">
                          <span className="text-xs font-bold capitalize text-muted-foreground">
                            {k}
                          </span>
                          <div>{String(v ?? "—")}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="whitespace-pre-wrap text-sm">
                    {p.description || "No description returned."}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      disabled={action.busy || p.status === "approved"}
                      onClick={() => void moderate(true)}
                    >
                      Approve product
                    </Button>
                    <Button
                      variant="destructive"
                      disabled={action.busy || p.status === "rejected"}
                      onClick={() => setRejecting(true)}
                    >
                      Reject product
                    </Button>
                  </div>
                  {rejecting && (
                    <div className="space-y-2">
                      <Field label="Rejection reason">
                        <textarea
                          required
                          minLength={2}
                          maxLength={500}
                          className={`${ctl} h-24 py-2`}
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                        />
                      </Field>
                      <Button
                        variant="destructive"
                        disabled={action.busy || reason.trim().length < 2}
                        onClick={() => void moderate(false)}
                      >
                        Confirm rejection
                      </Button>
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </SectionCard>
      )}
    </div>
  );
}

function Categories() {
  const resource = usePagedResource((params) => adminApi.categories(params), {});
  const [edit, setEdit] = useState<ApiRecord | null>(null);
  const action = useAction();
  const rows = rowsOf(resource.data);
  const startEdit = async (row?: ApiRecord) => {
    if (!row) {
      setEdit({ name: "", description: "", parent_id: "", is_active: true, sort_order: 0 });
      return;
    }
    const result = await action.run(() => adminApi.category(idOf(row)));
    if (result !== undefined) setEdit(unwrap(result));
  };
  const save = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!edit) return;
    const fields = {
      name: String(edit.name || "").trim(),
      description: String(edit.description || "").trim(),
      is_active: Boolean(edit.is_active),
      sort_order: Number(edit.sort_order || 0),
    };
    const payload: ApiRecord =
      edit.image_file instanceof File
        ? (() => {
            const form = new FormData();
            Object.entries(fields).forEach(([key, value]) => form.append(key, String(value)));
            if (edit.parent_id) form.append("parent_id", String(edit.parent_id));
            form.append("image", edit.image_file);
            return form;
          })()
        : { ...fields, ...(edit.parent_id ? { parent_id: Number(edit.parent_id) } : {}) };
    const response = await action.run(() =>
      edit.id ? adminApi.updateCategory(idOf(edit), payload) : adminApi.createCategory(payload),
    );
    if (response !== undefined) {
      setEdit(null);
      resource.reload();
    }
  };
  const remove = async (id: number) => {
    if (!window.confirm("Delete this category? The API may reject deletion when products use it."))
      return;
    const response = await action.run(() => adminApi.deleteCategory(id));
    if (response !== undefined) resource.reload();
  };
  return (
    <div className="space-y-5">
      <SectionCard
        title="Category management"
        actions={
          <div className="flex gap-2">
            <SearchBox
              search={resource.search}
              setSearch={resource.setSearch}
              submit={resource.submitSearch}
            />
            <Button onClick={() => void startEdit()}>Add category</Button>
          </div>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              {
                key: "name",
                label: "Category",
                render: (r) => (
                  <>
                    <b>{r.name}</b>
                    <br />
                    <span className="text-xs text-muted-foreground">/{r.slug || "—"}</span>
                  </>
                ),
              },
              { key: "parent", label: "Parent", render: (r) => r.parent?.name || "—" },
              { key: "sort_order", label: "Sort order" },
              {
                key: "is_active",
                label: "Visibility",
                render: (r) => (
                  <StatusBadge value={r.is_active === false ? "inactive" : "active"} />
                ),
              },
              {
                key: "actions",
                label: "Actions",
                render: (r) => (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => void startEdit(r)}>
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        void action
                          .run(() => adminApi.patchCategory(idOf(r), { is_active: !r.is_active }))
                          .then((x) => x !== undefined && resource.reload())
                      }
                    >
                      {r.is_active === false ? "Activate" : "Deactivate"}
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => void remove(idOf(r))}>
                      Delete
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {edit && (
        <SectionCard title={edit.id ? "Edit category" : "Create category"}>
          <form onSubmit={save} className={`${formGrid} max-w-3xl`}>
            <Field label="Name" required>
              <Input
                required
                value={edit.name || ""}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </Field>
            <Field label="Parent category">
              <select
                className={ctl}
                value={edit.parent_id || ""}
                onChange={(e) => setEdit({ ...edit, parent_id: e.target.value || null })}
              >
                <option value="">No parent</option>
                {rows
                  .filter((r) => r.id !== edit.id)
                  .map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name}
                    </option>
                  ))}
              </select>
            </Field>
            <Field label="Description">
              <textarea
                className={`${ctl} h-24 py-2`}
                value={edit.description || ""}
                onChange={(e) => setEdit({ ...edit, description: e.target.value })}
              />
            </Field>
            <Field label="Category image (optional)">
              <Input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => setEdit({ ...edit, image_file: e.target.files?.[0] })}
              />
            </Field>
            <Field label="Sort order">
              <Input
                type="number"
                min="0"
                value={edit.sort_order ?? 0}
                onChange={(e) => setEdit({ ...edit, sort_order: e.target.value })}
              />
            </Field>
            <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={Boolean(edit.is_active)}
                onChange={(e) => setEdit({ ...edit, is_active: e.target.checked })}
              />
              Active
            </label>
            <ActionError message={action.error} />
            <div className="flex gap-2 sm:col-span-2">
              <Button disabled={action.busy}>Save category</Button>
              <Button type="button" variant="outline" onClick={() => setEdit(null)}>
                Cancel
              </Button>
            </div>
          </form>
        </SectionCard>
      )}
    </div>
  );
}

function Coupons() {
  const [status, setStatus] = useState("");
  const resource = usePagedResource((params) => adminApi.coupons(params), { status });
  const [edit, setEdit] = useState<ApiRecord | null>(null);
  const action = useAction();
  const rows = rowsOf(resource.data);
  const blank = {
    code: "",
    description: "",
    type: "percent",
    value: "",
    min_order_amount: "",
    max_discount: "",
    usage_limit: "",
    usage_limit_per_user: "",
    starts_at: "",
    expires_at: "",
    is_active: true,
  };
  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    const payload = {
      ...edit,
      code: String(edit.code || "")
        .trim()
        .toUpperCase(),
      value: Number(edit.value),
      min_order_amount: edit.min_order_amount ? Number(edit.min_order_amount) : null,
      max_discount: edit.max_discount ? Number(edit.max_discount) : null,
      usage_limit: edit.usage_limit ? Number(edit.usage_limit) : null,
      usage_limit_per_user: edit.usage_limit_per_user ? Number(edit.usage_limit_per_user) : null,
    };
    const result = await action.run(() =>
      edit.id ? adminApi.updateCoupon(idOf(edit), payload) : adminApi.createCoupon(payload),
    );
    if (result !== undefined) {
      setEdit(null);
      resource.reload();
    }
  };
  return (
    <div className="space-y-5">
      <SectionCard
        title="Coupons"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Status">
              <select
                className={ctl}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  resource.setPage(1);
                }}
              >
                <option value="">All</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </Field>
            <SearchBox
              search={resource.search}
              setSearch={resource.setSearch}
              submit={resource.submitSearch}
            />
            <Button onClick={() => setEdit({ ...blank })}>Create coupon</Button>
          </div>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              {
                key: "code",
                label: "Code",
                render: (r) => (
                  <>
                    <b>{r.code}</b>
                    <br />
                    <span className="text-xs text-muted-foreground">{r.description || ""}</span>
                  </>
                ),
              },
              {
                key: "type",
                label: "Discount",
                render: (r) => (r.type === "percent" ? `${r.value}%` : money(r.value)),
              },
              {
                key: "starts_at",
                label: "Validity",
                render: (r) => (
                  <>
                    {dateLabel(r.starts_at)} – {dateLabel(r.expires_at)}
                  </>
                ),
              },
              {
                key: "usage_count",
                label: "Usage",
                render: (r) =>
                  `${r.used_count ?? r.usage_count ?? 0}${r.usage_limit ? ` / ${r.usage_limit}` : ""}`,
              },
              {
                key: "is_active",
                label: "Status",
                render: (r) => <StatusBadge value={r.is_active ? "active" : "inactive"} />,
              },
              {
                key: "actions",
                label: "Actions",
                render: (r) => (
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        const full = await action.run(() => adminApi.coupon(idOf(r)));
                        if (full !== undefined) setEdit(unwrap(full));
                      }}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        if (window.confirm(`Delete coupon ${r.code}?`))
                          void action
                            .run(() => adminApi.deleteCoupon(idOf(r)))
                            .then((x) => x !== undefined && resource.reload());
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {edit && (
        <SectionCard title={edit.id ? "Edit coupon" : "Create coupon"}>
          <form onSubmit={save} className={`${formGrid} max-w-4xl`}>
            <Field label="Coupon code" required>
              <Input
                required
                value={edit.code || ""}
                onChange={(e) => setEdit({ ...edit, code: e.target.value })}
              />
            </Field>
            <Field label="Discount type" required>
              <select
                className={ctl}
                value={edit.type || "percent"}
                onChange={(e) => setEdit({ ...edit, type: e.target.value })}
              >
                <option value="percent">Percentage</option>
                <option value="fixed">Fixed amount</option>
              </select>
            </Field>
            <Field label="Discount value" required>
              <Input
                required
                type="number"
                min="0.01"
                max={edit.type === "percent" ? 100 : undefined}
                step="0.01"
                value={edit.value || ""}
                onChange={(e) => setEdit({ ...edit, value: e.target.value })}
              />
            </Field>
            <Field label="Minimum order">
              <Input
                type="number"
                min="0"
                step="0.01"
                value={edit.min_order_amount ?? ""}
                onChange={(e) => setEdit({ ...edit, min_order_amount: e.target.value })}
              />
            </Field>
            <Field label="Maximum discount">
              <Input
                type="number"
                min="0"
                step="0.01"
                value={edit.max_discount ?? ""}
                onChange={(e) => setEdit({ ...edit, max_discount: e.target.value })}
              />
            </Field>
            <Field label="Total use limit">
              <Input
                type="number"
                min="1"
                value={edit.usage_limit ?? ""}
                onChange={(e) => setEdit({ ...edit, usage_limit: e.target.value })}
              />
            </Field>
            <Field label="Per customer limit">
              <Input
                type="number"
                min="1"
                value={edit.usage_limit_per_user ?? ""}
                onChange={(e) => setEdit({ ...edit, usage_limit_per_user: e.target.value })}
              />
            </Field>
            <Field label="Starts">
              <Input
                type="datetime-local"
                value={String(edit.starts_at || "").slice(0, 16)}
                onChange={(e) => setEdit({ ...edit, starts_at: e.target.value })}
              />
            </Field>
            <Field label="Expires">
              <Input
                type="datetime-local"
                value={String(edit.expires_at || "").slice(0, 16)}
                onChange={(e) => setEdit({ ...edit, expires_at: e.target.value })}
              />
            </Field>
            <Field label="Description">
              <Input
                value={edit.description || ""}
                onChange={(e) => setEdit({ ...edit, description: e.target.value })}
              />
            </Field>
            <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={Boolean(edit.is_active)}
                onChange={(e) => setEdit({ ...edit, is_active: e.target.checked })}
              />
              Active
            </label>
            <ActionError message={action.error} />
            <div className="flex gap-2 sm:col-span-2">
              <Button disabled={action.busy}>Save coupon</Button>
              <Button type="button" variant="outline" onClick={() => setEdit(null)}>
                Cancel
              </Button>
            </div>
          </form>
        </SectionCard>
      )}
    </div>
  );
}

function Customers() {
  const [active, setActive] = useState("");
  const resource = usePagedResource((params) => adminApi.customers(params), { is_active: active });
  const [selected, setSelected] = useState<number | null>(null);
  const detail = useLiveData(
    () => (selected ? adminApi.customer(selected) : Promise.resolve(null)),
    [selected],
  );
  const action = useAction();
  const rows = rowsOf(resource.data);
  const toggle = async (row: ApiRecord) => {
    const next = !(row.is_active === false || row.is_active === 0);
    if (
      !next &&
      !window.confirm(
        `Block ${row.full_name || row.email || "this customer"}? The API revokes active sessions.`,
      )
    )
      return;
    const result = await action.run(() => adminApi.customerStatus(idOf(row), next));
    if (result !== undefined) resource.reload();
  };
  return (
    <div className="space-y-5">
      <SectionCard
        title="Customers"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Account status">
              <select
                className={ctl}
                value={active}
                onChange={(e) => {
                  setActive(e.target.value);
                  resource.setPage(1);
                }}
              >
                <option value="">All</option>
                <option value="1">Active</option>
                <option value="0">Blocked</option>
              </select>
            </Field>
            <SearchBox
              search={resource.search}
              setSearch={resource.setSearch}
              submit={resource.submitSearch}
            />
          </div>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              {
                key: "full_name",
                label: "Customer",
                render: (r) => (
                  <>
                    <b>{r.full_name || `${r.first_name || ""} ${r.last_name || ""}`}</b>
                    <br />
                    <span className="text-xs text-muted-foreground">{r.email}</span>
                  </>
                ),
              },
              { key: "phone", label: "Phone" },
              { key: "created_at", label: "Joined", render: (r) => dateLabel(r.created_at) },
              {
                key: "is_active",
                label: "Status",
                render: (r) => (
                  <StatusBadge
                    value={r.is_active === false || r.is_active === 0 ? "blocked" : "active"}
                  />
                ),
              },
              {
                key: "actions",
                label: "Actions",
                render: (r) => (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => setSelected(idOf(r))}>
                      Details
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => void toggle(r)}>
                      {r.is_active === false || r.is_active === 0 ? "Unblock" : "Block"}
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {selected && (
        <SectionCard
          title="Customer details"
          actions={
            <Button variant="ghost" onClick={() => setSelected(null)}>
              Close
            </Button>
          }
        >
          {detail.loading ? (
            <div className="h-20 animate-pulse rounded-xl bg-muted" />
          ) : detail.error ? (
            <ErrorBlock message={detail.error} retry={detail.reload} />
          ) : (
            detail.data &&
            (() => {
              const c = unwrap(detail.data);
              const orders = Array.isArray(c.orders) ? c.orders : rowsOf(c.orders || {});
              return (
                <div className="space-y-4">
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      ["Name", c.full_name || `${c.first_name || ""} ${c.last_name || ""}`],
                      ["Email", c.email],
                      ["Phone", c.phone],
                      ["Status", c.is_active === false || c.is_active === 0 ? "Blocked" : "Active"],
                      ["Created", dateLabel(c.created_at)],
                    ].map(([k, v]) => (
                      <div key={String(k)} className="rounded-lg bg-muted/40 p-3">
                        <div className="text-xs font-bold capitalize text-muted-foreground">
                          {k}
                        </div>
                        <div className="mt-1 text-sm">{String(v ?? "—")}</div>
                      </div>
                    ))}
                  </div>
                  <h3 className="font-bold">Order history</h3>
                  <DataTable
                    rows={orders}
                    empty="No customer orders returned by the API."
                    columns={[
                      {
                        key: "order_number",
                        label: "Order",
                        render: (o) => o.order_number || `#${o.id}`,
                      },
                      { key: "created_at", label: "Date", render: (o) => dateLabel(o.created_at) },
                      {
                        key: "status",
                        label: "Status",
                        render: (o) => <StatusBadge value={o.status} />,
                      },
                      { key: "total", label: "Total", render: (o) => money(o.total) },
                    ]}
                  />
                </div>
              );
            })()
          )}
        </SectionCard>
      )}
    </div>
  );
}

function Orders() {
  const [status, setStatus] = useState("");
  const [payment, setPayment] = useState("");
  const resource = usePagedResource((params) => adminApi.orders(params), {
    status,
    payment_status: payment,
  });
  const [selected, setSelected] = useState<number | null>(null);
  const detail = useLiveData(
    () => (selected ? adminApi.order(selected) : Promise.resolve(null)),
    [selected],
  );
  const action = useAction();
  const rows = rowsOf(resource.data);
  const order = detail.data ? unwrap(detail.data) : null;
  const updatePart = async (id: number, next: string) => {
    const body: ApiRecord = { status: next };
    if (next === "shipped") {
      const carrier = window.prompt("Carrier name");
      if (!carrier?.trim()) return;
      const tracking = window.prompt("Tracking number");
      if (!tracking?.trim()) return;
      body.carrier = carrier.trim();
      body.tracking_number = tracking.trim();
    }
    if (next === "cancelled") {
      const reason = window.prompt("Cancellation reason");
      if (!reason?.trim()) return;
      body.reason = reason.trim();
    }
    const result = await action.run(() => adminApi.updateVendorOrder(idOf(order), id, body));
    if (result !== undefined) {
      detail.reload();
      resource.reload();
    }
  };
  const markPaid = async () => {
    if (
      !selected ||
      !window.confirm(
        "Confirm that the COD amount was physically collected before recording payment?",
      )
    )
      return;
    const result = await action.run(() => adminApi.setPayment(selected, "paid"));
    if (result !== undefined) {
      detail.reload();
      resource.reload();
    }
  };
  const invoice = async () => {
    if (!selected) return;
    const blob = await action.run(() => adminApi.invoice(selected));
    if (blob instanceof Blob) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    }
  };
  return (
    <div className="space-y-5">
      <SectionCard
        title="Marketplace orders"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Fulfillment">
              <select
                className={ctl}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  resource.setPage(1);
                }}
              >
                <option value="">All statuses</option>
                {["pending", "confirmed", "shipped", "delivered", "cancelled"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field label="Payment">
              <select
                className={ctl}
                value={payment}
                onChange={(e) => {
                  setPayment(e.target.value);
                  resource.setPage(1);
                }}
              >
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
                <option value="refunded">Refunded</option>
              </select>
            </Field>
            <SearchBox
              search={resource.search}
              setSearch={resource.setSearch}
              submit={resource.submitSearch}
            />
          </div>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              {
                key: "order_number",
                label: "Order",
                render: (o) => (
                  <Button
                    variant="link"
                    className="h-auto p-0"
                    onClick={() => setSelected(idOf(o))}
                  >
                    {o.order_number || `#${o.id}`}
                  </Button>
                ),
              },
              {
                key: "customer",
                label: "Customer",
                render: (o) => (
                  <>
                    {o.customer?.full_name || o.user?.full_name || "—"}
                    <br />
                    <span className="text-xs text-muted-foreground">
                      {o.customer?.email || o.user?.email || ""}
                    </span>
                  </>
                ),
              },
              { key: "created_at", label: "Placed", render: (o) => dateLabel(o.created_at) },
              {
                key: "status",
                label: "Fulfillment",
                render: (o) => <StatusBadge value={o.status} />,
              },
              {
                key: "payment_status",
                label: "Payment",
                render: (o) => <StatusBadge value={o.payment_status} />,
              },
              { key: "total", label: "Total", render: (o) => money(o.total) },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {selected && (
        <SectionCard
          title={`Order ${order?.order_number || `#${selected}`}`}
          actions={
            <Button variant="ghost" onClick={() => setSelected(null)}>
              Close
            </Button>
          }
        >
          {detail.loading ? (
            <div className="h-20 animate-pulse rounded-xl bg-muted" />
          ) : detail.error ? (
            <ErrorBlock message={detail.error} retry={detail.reload} />
          ) : (
            order && (
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["Customer", order.customer?.full_name || order.user?.full_name],
                    ["Email", order.customer?.email || order.user?.email],
                    ["Payment", order.payment_status],
                    ["Fulfillment", order.status],
                    ["Total", money(order.total)],
                    [
                      "Address",
                      [
                        order.ship_address_line1,
                        order.ship_city,
                        order.ship_state,
                        order.ship_postal_code,
                      ]
                        .filter(Boolean)
                        .join(", "),
                    ],
                    ["Carrier", order.carrier],
                    ["Tracking", order.tracking_number],
                  ].map(([k, v]) => (
                    <div key={String(k)} className="rounded-lg bg-muted/40 p-3">
                      <div className="text-xs font-bold capitalize text-muted-foreground">{k}</div>
                      <div className="mt-1 text-sm">{String(v ?? "—")}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => void invoice()}>
                    Download invoice
                  </Button>
                  {String(order.payment_method) === "cod" &&
                    String(order.payment_status) !== "paid" && (
                      <Button variant="outline" onClick={() => void markPaid()}>
                        Record collected COD payment
                      </Button>
                    )}
                </div>
                <h3 className="font-bold">Vendor fulfillment</h3>
                {Array.isArray(order.vendor_orders) && order.vendor_orders.length ? (
                  order.vendor_orders.map((part: ApiRecord) => (
                    <div key={part.id} className="space-y-2 rounded-xl border border-border p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <b>{part.vendor?.business_name || part.vendor_name || "Vendor"}</b>
                        <StatusBadge value={part.status} />
                        <span className="text-xs text-muted-foreground">
                          {part.carrier || ""} {part.tracking_number || ""}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 text-sm">
                        {(part.items || []).map((item: ApiRecord) => (
                          <li key={item.id}>
                            {item.name || item.product?.name} × {item.quantity} ·{" "}
                            {money(item.total || item.price)}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {(Array.isArray(part.allowed_next_statuses)
                          ? part.allowed_next_statuses
                          : []
                        ).map((next: string) => (
                          <Button
                            key={next}
                            size="sm"
                            variant="outline"
                            disabled={action.busy}
                            onClick={() => void updatePart(idOf(part), next)}
                          >
                            Set {next.replaceAll("_", " ")}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <EmptyBlock>No vendor order breakdown was returned.</EmptyBlock>
                )}
              </div>
            )
          )}
        </SectionCard>
      )}
    </div>
  );
}

function Returns() {
  const [status, setStatus] = useState("");
  const resource = usePagedResource((params) => adminApi.returns(params), { status });
  const action = useAction();
  const [selected, setSelected] = useState<ApiRecord | null>(null);
  const [reference, setReference] = useState("");
  const [restock, setRestock] = useState(false);
  const rows = rowsOf(resource.data);
  const update = async (next: string) => {
    if (!selected) return;
    if (
      next === "refunded" &&
      !window.confirm(
        "Confirm the customer has already been repaid outside this API. This action only records the refund reference and does not move money.",
      )
    )
      return;
    const body: ApiRecord = { status: next };
    if (next === "refunded") {
      if (!reference.trim()) return;
      body.reference = reference.trim();
      body.restock = restock;
    }
    const result = await action.run(() => adminApi.updateReturn(idOf(selected), body));
    if (result !== undefined) {
      setSelected(null);
      setReference("");
      resource.reload();
    }
  };
  return (
    <div className="space-y-5">
      <SectionCard
        title="Return requests"
        actions={
          <Field label="Status">
            <select
              className={ctl}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                resource.setPage(1);
              }}
            >
              <option value="">All</option>
              {["requested", "approved", "rejected", "refunded"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </Field>
        }
      >
        <ActionError message={action.error} />
        <ResourceState
          loading={resource.loading}
          error={resource.error}
          retry={resource.reload}
          empty={!rows.length}
        >
          <DataTable
            rows={rows}
            columns={[
              {
                key: "id",
                label: "Return",
                render: (r) => (
                  <Button variant="link" className="h-auto p-0" onClick={() => setSelected(r)}>
                    {r.return_number || `#${r.id}`}
                  </Button>
                ),
              },
              {
                key: "order",
                label: "Order",
                render: (r) => r.order?.order_number || `#${r.order_id || "—"}`,
              },
              {
                key: "customer",
                label: "Customer",
                render: (r) => r.customer?.full_name || r.order?.customer?.full_name || "—",
              },
              {
                key: "item",
                label: "Item",
                render: (r) => r.order_item?.product?.name || r.product?.name || r.item_name || "—",
              },
              { key: "reason", label: "Reason", render: (r) => r.reason || "—" },
              {
                key: "amount",
                label: "Requested refund",
                render: (r) => money(r.amount ?? r.refund_amount),
              },
              { key: "status", label: "Status", render: (r) => <StatusBadge value={r.status} /> },
            ]}
          />
        </ResourceState>
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={resource.setPage} />
        )}
      </SectionCard>
      {selected && (
        <SectionCard
          title={`Return #${selected.id}`}
          actions={
            <Button variant="ghost" onClick={() => setSelected(null)}>
              Close
            </Button>
          }
        >
          <div className="space-y-3">
            <p className="text-sm">
              {selected.reason || "No reason returned"} · Requested amount{" "}
              {money(selected.amount ?? selected.refund_amount)}
            </p>
            <div className="flex flex-wrap gap-2">
              {selected.status === "requested" && (
                <>
                  <Button onClick={() => void update("approved")}>Approve request</Button>
                  <Button variant="destructive" onClick={() => void update("rejected")}>
                    Reject request
                  </Button>
                </>
              )}
              {selected.status === "approved" && (
                <div className="grid w-full gap-3 sm:grid-cols-[1fr_auto_auto]">
                  <Field label="Refund receipt reference (refund must already be paid)" required>
                    <Input
                      required
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                    />
                  </Field>
                  <label className="flex items-center gap-2 self-end pb-3 text-sm">
                    <input
                      type="checkbox"
                      checked={restock}
                      onChange={(e) => setRestock(e.target.checked)}
                    />
                    Restock item
                  </label>
                  <Button
                    className="self-end"
                    disabled={!reference.trim() || action.busy}
                    onClick={() => void update("refunded")}
                  >
                    Record refund paid
                  </Button>
                </div>
              )}
            </div>
            <ActionError message={action.error} />
            <p className="text-xs text-muted-foreground">
              The API records an externally completed refund; it does not submit a payment or
              refund.
            </p>
          </div>
        </SectionCard>
      )}
    </div>
  );
}

function Reviews() {
  const [status, setStatus] = useState("");
  const resource = usePagedResource((params) => adminApi.reviews(params), { status });
  const action = useAction();
  const rows = rowsOf(resource.data);
  const moderate = async (row: ApiRecord, next: string) => {
    const result = await action.run(() => adminApi.reviewStatus(idOf(row), next));
    if (result !== undefined) resource.reload();
  };
  const remove = async (row: ApiRecord) => {
    if (!window.confirm("Permanently delete this review?")) return;
    const result = await action.run(() => adminApi.deleteReview(idOf(row)));
    if (result !== undefined) resource.reload();
  };
  return (
    <SectionCard
      title="Review moderation"
      actions={
        <div className="flex flex-wrap items-end gap-2">
          <Field label="Visibility">
            <select
              className={ctl}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                resource.setPage(1);
              }}
            >
              <option value="">All</option>
              <option value="published">Published</option>
              <option value="hidden">Hidden</option>
              <option value="pending">Pending</option>
            </select>
          </Field>
          <SearchBox
            search={resource.search}
            setSearch={resource.setSearch}
            submit={resource.submitSearch}
          />
        </div>
      }
    >
      <ActionError message={action.error} />
      <ResourceState
        loading={resource.loading}
        error={resource.error}
        retry={resource.reload}
        empty={!rows.length}
      >
        <DataTable
          rows={rows}
          columns={[
            {
              key: "product",
              label: "Product",
              render: (r) => r.product?.name || r.product_name || "—",
            },
            {
              key: "customer",
              label: "Customer",
              render: (r) => r.customer?.full_name || r.user?.full_name || "—",
            },
            { key: "rating", label: "Rating", render: (r) => `${r.rating ?? "—"} / 5` },
            {
              key: "comment",
              label: "Review",
              render: (r) => (
                <p className="max-w-md whitespace-pre-wrap">{r.comment || r.body || "—"}</p>
              ),
            },
            { key: "status", label: "Status", render: (r) => <StatusBadge value={r.status} /> },
            {
              key: "actions",
              label: "Actions",
              render: (r) => (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      void moderate(r, String(r.status) === "published" ? "hidden" : "published")
                    }
                  >
                    {String(r.status) === "published" ? "Hide" : "Publish"}
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => void remove(r)}>
                    Delete
                  </Button>
                </div>
              ),
            },
          ]}
        />
      </ResourceState>
      {!resource.loading && !resource.error && resource.data && (
        <Pager value={resource.data} onPage={resource.setPage} />
      )}
    </SectionCard>
  );
}

function Reports() {
  const [kind, setKind] = useState("sales");
  const [range, setRange] = useState("30d");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [group, setGroup] = useState("daily");
  const [threshold, setThreshold] = useState("5");
  const [limit, setLimit] = useState("100");
  const params = {
    range,
    ...(range === "custom" ? { from, to } : {}),
    group_by: group,
    ...(kind === "inventory" ? { threshold: Number(threshold), limit: Number(limit) } : {}),
  };
  const resource = useLiveData(
    () =>
      range === "custom" && (!from || !to) ? Promise.resolve(null) : adminApi.report(kind, params),
    [kind, range, from, to, group, threshold, limit],
  );
  const payload = resource.data
    ? Array.isArray(resource.data.data)
      ? resource.data
      : unwrap(resource.data)
    : null;
  const rows = useMemo(() => (payload ? rowsOf(payload) : []), [payload]);
  const summary = payload?.summary;
  const download = async () => {
    try {
      const blob = await adminApi.reportCsv(kind, params);
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `sdm-cart-${kind}-report-${new Date().toISOString().slice(0, 10)}.csv`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (cause) {
      window.alert(cause instanceof Error ? cause.message : "CSV export failed");
    }
  };
  const columns = useMemo(() => {
    const sample = rows[0];
    return sample
      ? Object.keys(sample)
          .filter((key) => typeof sample[key] !== "object" || sample[key] === null)
          .map((key) => ({ key, label: key.replaceAll("_", " ") }))
      : [];
  }, [rows]);
  const dateKey = columns.find((column) => /date|week|month|period/i.test(column.key))?.key;
  const valueKey = columns.find((column) =>
    /sales|revenue|subtotal|amount|total|orders|units|count/i.test(column.key),
  )?.key;
  const chartRows =
    dateKey && valueKey
      ? rows.map((row) => ({
          label: String(row[dateKey] ?? ""),
          value: Number(row[valueKey] ?? 0),
        }))
      : [];
  return (
    <div className="space-y-5">
      <SectionCard
        title="Reports"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Report">
              <select className={ctl} value={kind} onChange={(e) => setKind(e.target.value)}>
                {["sales", "products", "vendors", "customers", "coupons", "inventory"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field label="Range">
              <select className={ctl} value={range} onChange={(e) => setRange(e.target.value)}>
                {[
                  "today",
                  "yesterday",
                  "7d",
                  "30d",
                  "90d",
                  "this_month",
                  "last_month",
                  "this_year",
                  "custom",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            {range === "custom" && (
              <>
                <Field label="From">
                  <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
                </Field>
                <Field label="To">
                  <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
                </Field>
              </>
            )}
            <Field label="Grouping">
              <select className={ctl} value={group} onChange={(e) => setGroup(e.target.value)}>
                <option>daily</option>
                <option>weekly</option>
                <option>monthly</option>
              </select>
            </Field>
            {kind === "inventory" && (
              <>
                <Field label="Low-stock threshold">
                  <Input
                    type="number"
                    min="0"
                    value={threshold}
                    onChange={(e) => setThreshold(e.target.value)}
                  />
                </Field>
                <Field label="Row limit">
                  <Input
                    type="number"
                    min="1"
                    max="500"
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                  />
                </Field>
              </>
            )}
            <Button
              variant="outline"
              disabled={range === "custom" && (!from || !to)}
              onClick={() => void download()}
            >
              Export CSV
            </Button>
          </div>
        }
      >
        {resource.loading ? (
          <div className="h-32 animate-pulse rounded-xl bg-muted" />
        ) : resource.error ? (
          <ErrorBlock message={resource.error} retry={resource.reload} />
        ) : range === "custom" && (!from || !to) ? (
          <p className="text-sm text-muted-foreground">Choose both dates to load this report.</p>
        ) : (
          <div className="space-y-4">
            {summary && typeof summary === "object" && (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {flattenMetrics(summary).map((item) => (
                  <div key={item.key} className="rounded-xl border border-border bg-background p-4">
                    <div className="text-xs font-bold capitalize text-muted-foreground">
                      {item.label}
                    </div>
                    <div className="mt-2 text-xl font-extrabold">
                      {/amount|revenue|sales|subtotal/i.test(item.label)
                        ? money(item.value)
                        : Number(item.value).toLocaleString("en-IN")}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {chartRows.length > 0 && (
              <div
                className="h-64 rounded-xl border border-border bg-background p-3"
                aria-label="Report chart"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartRows}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="label" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) =>
                        kind === "sales" ? money(value) : Number(value).toLocaleString("en-IN")
                      }
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary) / 0.12)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
            {rows.length && columns.length ? (
              <DataTable rows={rows} columns={columns} />
            ) : (
              <EmptyBlock>No report rows were returned for this range.</EmptyBlock>
            )}
          </div>
        )}
      </SectionCard>
    </div>
  );
}

function SettingsPanel() {
  const resource = useLiveData(() => adminApi.latestArrivalSettings(), []);
  const [days, setDays] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const stored = resource.data ? unwrap(resource.data)?.duration_days : null;
  const save = async (e: FormEvent) => {
    e.preventDefault();
    const number = Number(days);
    if (!Number.isInteger(number) || number < 1 || number > 365) {
      setError("Enter a whole number from 1 to 365.");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const result = await adminApi.updateLatestArrivalSettings(number);
      setSuccess(
        `Latest arrivals duration saved as ${unwrap(result)?.duration_days ?? number} days.`,
      );
      resource.reload();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save setting.");
    } finally {
      setSaving(false);
    }
  };
  const health = useLiveData(
    () => import("@/lib/api").then(({ publicApi }) => publicApi.health()),
    [],
  );
  return (
    <div className="space-y-5">
      <SectionCard title="Marketplace settings">
        <ResourceState loading={resource.loading} error={resource.error} retry={resource.reload}>
          <form onSubmit={save} className="max-w-xl space-y-4">
            <p className="text-sm text-muted-foreground">
              The backend controls when products are marked as latest arrivals. Allowed duration is
              1–365 days.
            </p>
            <Field label="Latest arrivals duration (days)" required>
              <Input
                required
                type="number"
                min="1"
                max="365"
                step="1"
                value={days || stored || ""}
                onChange={(e) => setDays(e.target.value)}
              />
            </Field>
            {error && <ActionError message={error} />}
            {success && (
              <p role="status" className="text-sm font-semibold text-primary">
                {success}
              </p>
            )}
            <Button disabled={saving}>{saving ? "Saving…" : "Save setting"}</Button>
          </form>
        </ResourceState>
      </SectionCard>
      <SectionCard title="API health">
        <div className="flex flex-wrap items-center gap-3">
          {health.loading ? (
            <span className="text-sm text-muted-foreground">Checking API health…</span>
          ) : health.error ? (
            <>
              <StatusBadge value="unavailable" />
              <span className="text-sm">{health.error}</span>
              <Button size="sm" variant="outline" onClick={health.reload}>
                Retry
              </Button>
            </>
          ) : (
            <>
              <StatusBadge value={String(unwrap(health.data)?.status || "connected")} />
              <span className="text-sm text-muted-foreground">
                Live health response received from the configured service.
              </span>
            </>
          )}
        </div>
      </SectionCard>
    </div>
  );
}

function ProfilePanel() {
  const [profile, setProfile] = useState<ApiRecord>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);
  const resource = useLiveData(() => authApi.me(), []);
  const user = resource.data ? unwrap(resource.data) : null;
  const fullName = String(user?.full_name || user?.name || "")
    .trim()
    .split(/\s+/);
  const values = Object.keys(profile).length
    ? profile
    : {
        ...(user || {}),
        first_name: user?.first_name || fullName[0] || "",
        last_name: user?.last_name || fullName.slice(1).join(" "),
      };
  const update = (key: string, value: string) =>
    setProfile((old: ApiRecord) => ({ ...values, ...old, [key]: value }));
  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await customerApi.profile({ first_name: values.first_name, last_name: values.last_name });
      setMessage("Profile saved from the API response.");
      resource.reload();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Profile update failed.");
    } finally {
      setBusy(false);
    }
  };
  const savePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await customerApi.changePassword({
        current_password: profile.current_password,
        password,
        password_confirmation: confirmation,
      });
      setMessage("Password change saved.");
      setPassword("");
      setConfirmation("");
      setProfile((old: ApiRecord) => ({ ...old, current_password: "" }));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Password update failed.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-5">
      <SectionCard title="Admin profile">
        <ResourceState loading={resource.loading} error={resource.error} retry={resource.reload}>
          <form onSubmit={saveProfile} className={`${formGrid} max-w-3xl`}>
            <Field label="First name" required>
              <Input
                required
                value={values.first_name || ""}
                onChange={(e) => update("first_name", e.target.value)}
              />
            </Field>
            <Field label="Last name">
              <Input
                value={values.last_name || ""}
                onChange={(e) => update("last_name", e.target.value)}
              />
            </Field>
            <Field label="Email">
              <Input disabled value={values.email || ""} />
            </Field>
            <Field label="Role">
              <Input disabled value={values.role || "super_admin"} />
            </Field>
            <ActionError message={error} />
            {message && <p className="text-sm font-semibold text-primary">{message}</p>}
            <Button disabled={busy}>Save profile</Button>
          </form>
        </ResourceState>
      </SectionCard>
      <SectionCard title="Change password">
        <form onSubmit={savePassword} className="grid max-w-3xl gap-4 sm:grid-cols-2">
          <Field label="Current password" required>
            <Input
              type="password"
              required
              value={profile.current_password || ""}
              onChange={(e) => setProfile({ ...profile, current_password: e.target.value })}
            />
          </Field>
          <span />
          <Field label="New password" required>
            <Input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Field>
          <Field label="Confirm new password" required>
            <Input
              type="password"
              required
              minLength={8}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
            />
          </Field>
          <ActionError message={error} />
          <Button disabled={busy}>Update password</Button>
        </form>
      </SectionCard>
    </div>
  );
}
