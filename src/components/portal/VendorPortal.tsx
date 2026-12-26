import { useState, type FormEvent } from "react";
import { BarChart3, ClipboardList, MessageSquare, Package, UserRound } from "lucide-react";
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
import { customerApi, publicApi, vendorApi, type ApiRecord } from "@/lib/api";
import {
  cardClass,
  DataTable,
  dataOf,
  dateLabel,
  EmptyBlock,
  errorText,
  ErrorBlock,
  money,
  Pager,
  PortalFrame,
  rowsOf,
  StatusBadge,
  useLiveData,
} from "@/components/portal/shared";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="size-4" /> },
  { id: "products", label: "Products", icon: <Package className="size-4" /> },
  { id: "orders", label: "Orders", icon: <ClipboardList className="size-4" /> },
  { id: "reviews", label: "Reviews", icon: <MessageSquare className="size-4" /> },
  { id: "profile", label: "Profile", icon: <UserRound className="size-4" /> },
];
const ctl =
  "h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10";
const grid = "grid gap-4 sm:grid-cols-2";
const labelClass = "grid gap-1.5 text-sm font-semibold";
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
      {required && (
        <span aria-hidden className="text-primary">
          *
        </span>
      )}
      {children}
    </label>
  );
}
function Card({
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
function ActionError({ message }: { message: string }) {
  return message ? (
    <p role="alert" className="rounded-lg bg-destructive/5 p-3 text-sm text-destructive">
      {message}
    </p>
  ) : null;
}
function useAction() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const run = async <T,>(fn: () => Promise<T>) => {
    setBusy(true);
    setError("");
    try {
      return await fn();
    } catch (e) {
      setError(errorText(e));
      return undefined;
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run, setError };
}
const unwrap = (value: ApiRecord) => dataOf(value);
const idOf = (value: ApiRecord) => Number(value.id);
function SearchBox({
  search,
  setSearch,
  submit,
}: {
  search: string;
  setSearch: (v: string) => void;
  submit: (e: FormEvent) => void;
}) {
  return (
    <form onSubmit={submit} className="flex gap-2">
      <Input
        aria-label="Search vendor records"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <Button variant="outline">Search</Button>
    </form>
  );
}
function ResourceState({
  loading,
  error,
  retry,
  empty = false,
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
function usePagedResource(loader: (params: ApiRecord) => Promise<ApiRecord>, params: ApiRecord) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const resource = useLiveData(
    () => loader({ ...params, search: query, page, per_page: 20 }),
    [page, query, ...Object.values(params)],
  );
  return {
    ...resource,
    page,
    setPage,
    search,
    setSearch,
    submitSearch: (e: FormEvent) => {
      e.preventDefault();
      setQuery(search.trim());
      setPage(1);
    },
  };
}

export function VendorPortal({ section }: { section: string }) {
  const view =
    section === "dashboard" ? (
      <VendorDashboard />
    ) : section === "products" ? (
      <Products />
    ) : section === "orders" ? (
      <Orders />
    ) : section === "reviews" ? (
      <Reviews />
    ) : section === "profile" ? (
      <VendorProfile />
    ) : (
      <EmptyBlock>This vendor section is not available.</EmptyBlock>
    );
  return (
    <PortalFrame panel="vendor" section={section} nav={NAV}>
      {view}
    </PortalFrame>
  );
}

function VendorDashboard() {
  const [range, setRange] = useState("30d");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const params = range === "custom" ? { range, from, to } : { range };
  const resource = useLiveData(
    () =>
      range === "custom" && (!from || !to) ? Promise.resolve(null) : vendorApi.dashboard(params),
    [range, from, to],
  );
  const data = resource.data ? unwrap(resource.data) : null;
  const orderStatus =
    data?.order_status && typeof data.order_status === "object" ? data.order_status : {};
  const count = (key: string) =>
    orderStatus[key] === undefined && orderStatus[key.toUpperCase()] === undefined
      ? undefined
      : Number(orderStatus[key] ?? orderStatus[key.toUpperCase()]);
  const totalOrders =
    data?.total_orders ??
    (Object.keys(orderStatus).length
      ? Object.values(orderStatus).reduce(
          (sum: number, value: unknown) => sum + Number(value || 0),
          0,
        )
      : undefined);
  const metrics = [
    { label: "Total orders", value: totalOrders },
    { label: "Pending orders", value: data?.pending_orders ?? count("pending") },
    { label: "Delivered orders", value: data?.delivered_orders ?? count("delivered") },
    { label: "Delivered subtotal", value: data?.delivered_subtotal, money: true },
    { label: "Customer refunds", value: data?.customer_refunds, money: true },
    { label: "Active products", value: data?.active_products },
    {
      label: "Low stock products",
      value: Array.isArray(data?.low_stock) ? data.low_stock.length : data?.low_stock,
    },
  ];
  const series = Array.isArray(data?.daily_subtotals)
    ? data.daily_subtotals
    : Object.entries(data?.daily_subtotals || {}).map(([date, value]) => ({ date, value }));
  const chart = series.map((row: ApiRecord) => ({
    date: String(row.date || row.label || ""),
    value: Number(row.subtotal ?? row.amount ?? row.value ?? 0),
  }));
  const topProducts = Array.isArray(data?.top_products) ? data.top_products : [];
  const lowStockRows = Array.isArray(data?.low_stock) ? data.low_stock : [];
  return (
    <div className="space-y-5">
      <Card
        title="Store overview"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Date range">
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
          </div>
        }
      >
        {resource.loading ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[0, 1, 2, 3].map((x) => (
              <div key={x} className="h-24 animate-pulse rounded-xl bg-muted" />
            ))}
          </div>
        ) : resource.error ? (
          <ErrorBlock message={resource.error} retry={resource.reload} />
        ) : range === "custom" && (!from || !to) ? (
          <p className="text-sm text-muted-foreground">Choose both dates to load this range.</p>
        ) : data ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {metrics.map((item) => (
                <div key={item.label} className="rounded-xl border border-border bg-background p-4">
                  <div className="text-xs font-bold text-muted-foreground">{item.label}</div>
                  <div className="mt-2 text-2xl font-extrabold">
                    {item.value === undefined || item.value === null
                      ? "—"
                      : item.money
                        ? money(item.value, data.currency || "INR")
                        : Number(item.value).toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Sales values are API subtotals; they are not payout or settlement amounts.
            </p>
          </>
        ) : (
          <EmptyBlock>No dashboard values were returned by the API.</EmptyBlock>
        )}
      </Card>
      {!resource.loading && !resource.error && chart.length > 0 && (
        <Card title="Daily sales">
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="vendor-sales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(v) => money(v, String(data?.currency || "INR"))} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="url(#vendor-sales)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
      {!resource.loading && !resource.error && (
        <Card title="Order status overview">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(orderStatus).length ? (
              Object.entries(orderStatus).map(([status, count]) => (
                <div
                  key={status}
                  className="flex items-center justify-between rounded-xl border border-border p-3"
                >
                  <StatusBadge value={status} />
                  <b>{Number(count).toLocaleString("en-IN")}</b>
                </div>
              ))
            ) : (
              <EmptyBlock>No order status counts returned.</EmptyBlock>
            )}
          </div>
        </Card>
      )}
      {!resource.loading &&
        !resource.error &&
        (topProducts.length > 0 || lowStockRows.length > 0) && (
          <div className="grid gap-5 xl:grid-cols-2">
            {topProducts.length > 0 && (
              <Card title="Top products">
                <DataTable
                  rows={topProducts}
                  columns={[
                    {
                      key: "name",
                      label: "Product",
                      render: (row) => row.name || row.product_name || row.product?.name || "—",
                    },
                    {
                      key: "units",
                      label: "Units",
                      render: (row) => row.units ?? row.quantity ?? row.sold ?? "—",
                    },
                    {
                      key: "subtotal",
                      label: "Subtotal",
                      render: (row) =>
                        row.subtotal == null
                          ? "—"
                          : money(row.subtotal, String(data?.currency || "INR")),
                    },
                  ]}
                />
              </Card>
            )}
            {lowStockRows.length > 0 && (
              <Card title="Low stock products">
                <DataTable
                  rows={lowStockRows}
                  columns={[
                    {
                      key: "name",
                      label: "Product",
                      render: (row) => row.name || row.product_name || row.product?.name || "—",
                    },
                    { key: "sku", label: "SKU" },
                    {
                      key: "stock",
                      label: "Available stock",
                      render: (row) => row.stock ?? row.quantity ?? "—",
                    },
                  ]}
                />
              </Card>
            )}
          </div>
        )}
    </div>
  );
}

const blankProduct = {
  name: "",
  description: "",
  category_id: "",
  sku: "",
  price: "",
  compare_at_price: "",
  stock: "",
  is_active: true,
  variant_group: "",
  variant_size: "",
  variant_color: "",
};
function Products() {
  const [status, setStatus] = useState("");
  const [resource, setResourceParams] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const list = useLiveData(
    () => vendorApi.products({ status, search: query, page, per_page: 20 }),
    [status, query, page, resource],
  );
  const rows = rowsOf(list.data);
  const categories = useLiveData(() => publicApi.categories(), []);
  const categoryRows = rowsOf(categories.data).flatMap((row: ApiRecord) => [
    row,
    ...(Array.isArray(row.children) ? row.children : []),
  ]);
  const [edit, setEdit] = useState<ApiRecord | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const action = useAction();
  const [detailId, setDetailId] = useState<number | null>(null);
  const detail = useLiveData(
    () => (detailId ? vendorApi.product(detailId) : Promise.resolve(null)),
    [detailId],
  );
  const startEdit = async (row?: ApiRecord) => {
    if (!row) {
      setEditingId(null);
      setEdit({ ...blankProduct });
      return;
    }
    const full = await action.run(() => vendorApi.product(idOf(row)));
    if (full !== undefined) {
      setEditingId(idOf(row));
      setEdit({ ...blankProduct, ...unwrap(full) });
    }
  };
  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (!edit) return;
    const payload = {
      name: String(edit.name || "").trim(),
      description: String(edit.description || "").trim(),
      category_id: Number(edit.category_id),
      sku: String(edit.sku || "").trim(),
      price: Number(edit.price),
      compare_at_price: edit.compare_at_price ? Number(edit.compare_at_price) : null,
      stock: Number(edit.stock),
      is_active: Boolean(edit.is_active),
      variant_group: edit.variant_group || null,
      variant_size: edit.variant_size || null,
      variant_color: edit.variant_color || null,
    };
    const response = await action.run(() =>
      editingId ? vendorApi.updateProduct(editingId, payload) : vendorApi.createProduct(payload),
    );
    if (response !== undefined) {
      setEdit(null);
      setEditingId(null);
      setResourceParams((x) => x + 1);
    }
  };
  const deleteProduct = async (row: ApiRecord) => {
    if (!window.confirm(`Delete product ${row.name || ""}?`)) return;
    const result = await action.run(() => vendorApi.deleteProduct(idOf(row)));
    if (result !== undefined) setResourceParams((x) => x + 1);
  };
  const upload = async (product: ApiRecord, files: FileList | null) => {
    if (!files?.length) return;
    const selected = Array.from(files);
    if (selected.length > 5) {
      action.setError("Upload no more than five images at once.");
      return;
    }
    if ((Array.isArray(product.images) ? product.images.length : 0) + selected.length > 8) {
      action.setError("A product can have at most eight saved images.");
      return;
    }
    for (const file of selected) {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 2 * 1024 * 1024
      ) {
        action.setError(`${file.name}: choose JPG, PNG or WebP up to 2 MB.`);
        return;
      }
      const valid = await checkImageDimensions(file);
      if (!valid) {
        action.setError(
          `${file.name}: image must be at most 12 megapixels and 10,000 pixels on either side.`,
        );
        return;
      }
    }
    const result = await action.run(() => vendorApi.uploadImages(idOf(product), selected));
    if (result !== undefined) {
      setDetailId(idOf(product));
      detail.reload();
      setResourceParams((x) => x + 1);
    }
  };
  const removeImage = async (product: ApiRecord, image: ApiRecord) => {
    if (!window.confirm("Remove this image from the product gallery?")) return;
    const result = await action.run(() => vendorApi.deleteImage(idOf(product), idOf(image)));
    if (result !== undefined) {
      detail.reload();
      setResourceParams((x) => x + 1);
    }
  };
  const setPrimary = async (product: ApiRecord, image: ApiRecord) => {
    const result = await action.run(() => vendorApi.setPrimaryImage(idOf(product), idOf(image)));
    if (result !== undefined) {
      detail.reload();
      setResourceParams((x) => x + 1);
    }
  };
  return (
    <div className="space-y-5">
      <Card
        title="Products"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Status">
              <select
                className={ctl}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All</option>
                {["pending", "approved", "rejected", "active", "inactive"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <SearchBox
              search={search}
              setSearch={setSearch}
              submit={(e) => {
                e.preventDefault();
                setQuery(search.trim());
                setPage(1);
              }}
            />
            <Button onClick={() => void startEdit()}>Add product</Button>
          </div>
        }
      >
        <ActionError message={action.error} />
        {list.loading ? (
          <div className="h-28 animate-pulse rounded-xl bg-muted" />
        ) : list.error ? (
          <ErrorBlock message={list.error} retry={list.reload} />
        ) : rows.length ? (
          <DataTable
            rows={rows}
            columns={[
              {
                key: "name",
                label: "Product",
                render: (p) => (
                  <>
                    <b>{p.name}</b>
                    <br />
                    <span className="text-xs text-muted-foreground">SKU {p.sku || "—"}</span>
                  </>
                ),
              },
              { key: "price", label: "Price", render: (p) => money(p.price) },
              { key: "stock", label: "Stock" },
              {
                key: "status",
                label: "Status",
                render: (p) => (
                  <StatusBadge value={p.status || (p.is_active ? "active" : "inactive")} />
                ),
              },
              {
                key: "actions",
                label: "Actions",
                render: (p) => (
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" variant="outline" onClick={() => setDetailId(idOf(p))}>
                      Images
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => void startEdit(p)}>
                      Edit
                    </Button>
                    <Button size="sm" variant="destructive" onClick={() => void deleteProduct(p)}>
                      Delete
                    </Button>
                  </div>
                ),
              },
            ]}
          />
        ) : (
          <EmptyBlock />
        )}
        {!list.loading && !list.error && list.data && <Pager value={list.data} onPage={setPage} />}
      </Card>
      {edit && (
        <Card title={editingId ? "Edit product" : "Create product"}>
          <form onSubmit={save} className={`${grid} max-w-4xl`}>
            <Field label="Product name" required>
              <Input
                required
                value={edit.name || ""}
                onChange={(e) => setEdit({ ...edit, name: e.target.value })}
              />
            </Field>
            <Field label="Category" required>
              <select
                required
                className={ctl}
                value={edit.category_id || ""}
                onChange={(e) => setEdit({ ...edit, category_id: e.target.value })}
              >
                <option value="">Select a live category</option>
                {categoryRows.map((row: ApiRecord) => (
                  <option key={row.id} value={row.id}>
                    {row.name}
                  </option>
                ))}
              </select>
              {categories.error && (
                <span className="text-xs text-destructive">
                  Could not load categories: {categories.error}
                </span>
              )}
            </Field>
            <Field label="SKU" required>
              <Input
                required
                value={edit.sku || ""}
                onChange={(e) => setEdit({ ...edit, sku: e.target.value })}
              />
            </Field>
            <Field label="Price" required>
              <Input
                required
                type="number"
                min="0"
                step="0.01"
                value={edit.price || ""}
                onChange={(e) => setEdit({ ...edit, price: e.target.value })}
              />
            </Field>
            <Field label="Compare-at price">
              <Input
                type="number"
                min="0"
                step="0.01"
                value={edit.compare_at_price ?? ""}
                onChange={(e) => setEdit({ ...edit, compare_at_price: e.target.value })}
              />
            </Field>
            <Field label="Stock quantity" required>
              <Input
                required
                type="number"
                min="0"
                step="1"
                value={edit.stock ?? ""}
                onChange={(e) => setEdit({ ...edit, stock: e.target.value })}
              />
            </Field>
            <Field label="Description">
              <textarea
                className={`${ctl} h-28 py-2`}
                value={edit.description || ""}
                onChange={(e) => setEdit({ ...edit, description: e.target.value })}
              />
            </Field>
            <Field label="Variant group">
              <Input
                value={edit.variant_group || ""}
                onChange={(e) => setEdit({ ...edit, variant_group: e.target.value })}
              />
            </Field>
            <Field label="Variant size">
              <Input
                value={edit.variant_size || ""}
                onChange={(e) => setEdit({ ...edit, variant_size: e.target.value })}
              />
            </Field>
            <Field label="Variant color">
              <Input
                value={edit.variant_color || ""}
                onChange={(e) => setEdit({ ...edit, variant_color: e.target.value })}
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
              <Button disabled={action.busy || categories.loading || !!categories.error}>
                Save product
              </Button>
              <Button type="button" variant="outline" onClick={() => setEdit(null)}>
                Cancel
              </Button>
            </div>
          </form>
          <p className="text-xs text-muted-foreground">
            Each size/color option is a separate product ID. Use the same variant group for related
            options. New listings remain subject to backend approval.
          </p>
        </Card>
      )}
      {detailId && (
        <Card
          title="Product image gallery"
          actions={
            <Button variant="ghost" onClick={() => setDetailId(null)}>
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
              const p = unwrap(detail.data);
              const images = Array.isArray(p.images) ? p.images : [];
              return (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {images.map((image: ApiRecord) => (
                      <figure key={image.id} className="rounded-xl border border-border p-2">
                        <img
                          src={image.url}
                          alt={`${p.name || "Product"} image`}
                          className="aspect-square w-full rounded-lg object-cover"
                        />
                        <figcaption className="mt-2 flex flex-wrap gap-2">
                          <StatusBadge value={image.is_primary ? "primary" : "gallery"} />
                          {!image.is_primary && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => void setPrimary(p, image)}
                            >
                              Set primary
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => void removeImage(p, image)}
                          >
                            Remove
                          </Button>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                  {images.length === 0 && (
                    <EmptyBlock>No images returned for this product.</EmptyBlock>
                  )}
                  <Field label="Upload images (JPG, PNG or WebP; max 2 MB each)">
                    <Input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={(e) => void upload(p, e.target.files)}
                    />
                  </Field>
                  <ActionError message={action.error} />
                  <p className="text-xs text-muted-foreground">
                    The backend allows up to eight saved images per product. Existing records and
                    upload responses determine current gallery state.
                  </p>
                </div>
              );
            })()
          )}
        </Card>
      )}
    </div>
  );
}

async function checkImageDimensions(file: File) {
  return await new Promise<boolean>((resolve) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(
        image.width * image.height <= 12_000_000 && image.width <= 10_000 && image.height <= 10_000,
      );
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };
    image.src = url;
  });
}

function Orders() {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [refresh, setRefresh] = useState(0);
  const list = useLiveData(
    () => vendorApi.orders({ status, search: query, page, per_page: 20 }),
    [status, query, page, refresh],
  );
  const counts = useLiveData(() => vendorApi.orderCounts(), [refresh]);
  const [selected, setSelected] = useState<number | null>(null);
  const detail = useLiveData(
    () => (selected ? vendorApi.order(selected) : Promise.resolve(null)),
    [selected, refresh],
  );
  const [action, setAction] = useState(false);
  const [error, setError] = useState("");
  const rows = rowsOf(list.data);
  const order = detail.data ? unwrap(detail.data) : null;
  const update = async (next: string) => {
    if (!selected) return;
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
    setAction(true);
    setError("");
    try {
      await vendorApi.updateOrder(selected, body);
      setRefresh((v) => v + 1);
    } catch (cause) {
      setError(errorText(cause));
    } finally {
      setAction(false);
    }
  };
  return (
    <div className="space-y-5">
      <Card
        title="Assigned orders"
        actions={
          <div className="flex flex-wrap items-end gap-2">
            <Field label="Fulfillment">
              <select
                className={ctl}
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
              >
                <option value="">All statuses</option>
                {["pending", "confirmed", "shipped", "delivered", "cancelled"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <SearchBox
              search={search}
              setSearch={setSearch}
              submit={(e) => {
                e.preventDefault();
                setQuery(search.trim());
                setPage(1);
              }}
            />
          </div>
        }
      >
        {counts.loading ? (
          <div className="h-16 animate-pulse rounded-xl bg-muted" />
        ) : counts.error ? (
          <ErrorBlock message={counts.error} retry={counts.reload} />
        ) : (
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {Object.entries(unwrap(counts.data || {})).map(([key, value]) => (
              <div key={key} className="rounded-xl border border-border p-3">
                <div className="text-xs capitalize text-muted-foreground">
                  {key.replaceAll("_", " ")}
                </div>
                <div className="mt-1 text-xl font-extrabold">{String(value)}</div>
              </div>
            ))}
          </div>
        )}
        {list.loading ? (
          <div className="h-28 animate-pulse rounded-xl bg-muted" />
        ) : list.error ? (
          <ErrorBlock message={list.error} retry={list.reload} />
        ) : rows.length ? (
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
              { key: "created_at", label: "Placed", render: (o) => dateLabel(o.created_at) },
              {
                key: "customer",
                label: "Customer",
                render: (o) => o.customer?.full_name || o.order?.customer?.full_name || "—",
              },
              { key: "status", label: "Status", render: (o) => <StatusBadge value={o.status} /> },
              {
                key: "total",
                label: "Vendor order total",
                render: (o) => money(o.subtotal ?? o.total),
              },
            ]}
          />
        ) : (
          <EmptyBlock />
        )}
        {!list.loading && !list.error && list.data && <Pager value={list.data} onPage={setPage} />}
        <ActionError message={error} />
      </Card>
      {selected && (
        <Card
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
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ["Status", order.status],
                    ["Customer", order.customer?.full_name || order.order?.customer?.full_name],
                    ["Phone", order.customer?.phone || order.order?.ship_phone],
                    [
                      "Delivery address",
                      [
                        order.order?.ship_address_line1,
                        order.order?.ship_city,
                        order.order?.ship_state,
                        order.order?.ship_postal_code,
                      ]
                        .filter(Boolean)
                        .join(", "),
                    ],
                    ["Carrier", order.carrier],
                    ["Tracking number", order.tracking_number],
                  ].map(([k, v]) => (
                    <div key={String(k)} className="rounded-lg bg-muted/40 p-3">
                      <div className="text-xs font-bold capitalize text-muted-foreground">{k}</div>
                      <div className="mt-1 text-sm">{String(v ?? "—")}</div>
                    </div>
                  ))}
                </div>
                <h3 className="font-bold">Items assigned to your store</h3>
                <ul className="list-disc space-y-1 pl-5 text-sm">
                  {(order.items || []).map((item: ApiRecord) => (
                    <li key={item.id}>
                      {item.product?.name || item.name} × {item.quantity} ·{" "}
                      {money(item.total ?? item.price)}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(order.allowed_next_statuses)
                    ? order.allowed_next_statuses
                    : []
                  ).map((next: string) => (
                    <Button
                      key={next}
                      disabled={action}
                      variant={next === "cancelled" ? "destructive" : "outline"}
                      onClick={() => void update(next)}
                    >
                      Set {next.replaceAll("_", " ")}
                    </Button>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Only statuses returned in allowed_next_statuses are offered. Shipment updates
                  require carrier and tracking number.
                </p>
              </div>
            )
          )}
        </Card>
      )}
    </div>
  );
}

function Reviews() {
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const resource = useLiveData(() => vendorApi.reviews({ page, per_page: 20 }), [page, refresh]);
  const rows = rowsOf(resource.data);
  const [action, setAction] = useState<number | null>(null);
  const [reply, setReply] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const start = (row: ApiRecord) => {
    setAction(idOf(row));
    setReply(String(row.reply?.reply ?? row.reply ?? ""));
    setError("");
  };
  const save = async (e: FormEvent) => {
    e.preventDefault();
    if (action === null) return;
    setBusy(true);
    setError("");
    try {
      await vendorApi.replyReview(action, reply.trim());
      setAction(null);
      setRefresh((v) => v + 1);
    } catch (cause) {
      setError(errorText(cause));
    } finally {
      setBusy(false);
    }
  };
  const remove = async (id: number) => {
    if (!window.confirm("Delete your reply?")) return;
    setBusy(true);
    setError("");
    try {
      await vendorApi.removeReply(id);
      setRefresh((v) => v + 1);
    } catch (cause) {
      setError(errorText(cause));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-5">
      <Card title="Product reviews">
        <ActionError message={error} />
        {resource.loading ? (
          <div className="h-28 animate-pulse rounded-xl bg-muted" />
        ) : resource.error ? (
          <ErrorBlock message={resource.error} retry={resource.reload} />
        ) : rows.length ? (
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
                label: "Comment",
                render: (r) => (
                  <p className="max-w-sm whitespace-pre-wrap">{r.comment || r.body || "—"}</p>
                ),
              },
              {
                key: "reply",
                label: "Your reply",
                render: (r) => r.reply?.reply || r.reply || "—",
              },
              {
                key: "actions",
                label: "Actions",
                render: (r) => (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => start(r)}>
                      {r.reply ? "Edit reply" : "Reply"}
                    </Button>
                    {r.reply && (
                      <Button size="sm" variant="destructive" onClick={() => void remove(idOf(r))}>
                        Remove reply
                      </Button>
                    )}
                  </div>
                ),
              },
            ]}
          />
        ) : (
          <EmptyBlock />
        )}
        {!resource.loading && !resource.error && resource.data && (
          <Pager value={resource.data} onPage={setPage} />
        )}
      </Card>
      {action !== null && (
        <Card title="Write a vendor reply">
          <form onSubmit={save} className="space-y-3">
            <Field label="Reply (max 1,000 characters)" required>
              <textarea
                required
                maxLength={1000}
                className={`${ctl} h-28 py-2`}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />
            </Field>
            <p className="text-xs text-muted-foreground">
              The reply is saved through the vendor API and will be displayed only where the backend
              exposes it.
            </p>
            <div className="flex gap-2">
              <Button disabled={busy || !reply.trim()}>Save reply</Button>
              <Button type="button" variant="outline" onClick={() => setAction(null)}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
}

function VendorProfile() {
  const resource = useLiveData(() => import("@/lib/api").then(({ authApi }) => authApi.me()), []);
  const user = resource.data ? unwrap(resource.data) : null;
  const profile = user?.vendor_profile || {};
  const [values, setValues] = useState<ApiRecord>({});
  const [address, setAddress] = useState<ApiRecord>({});
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const fullName = String(user?.full_name || user?.name || "")
    .trim()
    .split(/\s+/);
  const data = {
    ...profile,
    ...user,
    first_name: user?.first_name || fullName[0] || "",
    last_name: user?.last_name || fullName.slice(1).join(" "),
    ...values,
  };
  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await customerApi.profile({ first_name: data.first_name, last_name: data.last_name });
      setMessage("Profile update saved by the API.");
      resource.reload();
    } catch (cause) {
      setError(errorText(cause));
    } finally {
      setBusy(false);
    }
  };
  const change = (key: string, value: string) =>
    setValues((old: ApiRecord) => ({ ...old, [key]: value }));
  const changePassword = async (e: FormEvent) => {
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
        current_password: address.current_password,
        password,
        password_confirmation: confirmation,
      });
      setMessage("Password changed.");
      setPassword("");
      setConfirmation("");
    } catch (cause) {
      setError(errorText(cause));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="space-y-5">
      <Card title="Vendor profile">
        <ResourceState loading={resource.loading} error={resource.error} retry={resource.reload}>
          <form onSubmit={save} className={`${grid} max-w-4xl`}>
            <Field label="First name" required>
              <Input
                required
                value={data.first_name || ""}
                onChange={(e) => change("first_name", e.target.value)}
              />
            </Field>
            <Field label="Last name">
              <Input
                value={data.last_name || ""}
                onChange={(e) => change("last_name", e.target.value)}
              />
            </Field>
            <Field label="Email">
              <Input disabled value={data.email || ""} />
            </Field>
            <Field label="Phone">
              <Input disabled value={data.phone || ""} />
            </Field>
            <Field label="Business name">
              <Input disabled value={data.business_name || "—"} />
            </Field>
            <Field label="Business phone">
              <Input disabled value={data.business_phone || "—"} />
            </Field>
            <Field label="Tax number">
              <Input disabled value={data.tax_number || "—"} />
            </Field>
            <Field label="Address">
              <Input disabled value={data.address_line || "—"} />
            </Field>
            <Field label="City">
              <Input disabled value={data.city || "—"} />
            </Field>
            <Field label="State">
              <Input disabled value={data.state || "—"} />
            </Field>
            <Field label="Postal code">
              <Input disabled value={data.postal_code || "—"} />
            </Field>
            <Field label="Account status">
              <span className="pt-2">
                <StatusBadge value={profile.status || "unknown"} />
              </span>
            </Field>
            <ActionError message={error} />
            {message && <p className="text-sm font-semibold text-primary">{message}</p>}
            <Button disabled={busy}>Save permitted profile fields</Button>
            <p className="text-xs text-muted-foreground sm:col-span-2">
              The documented profile endpoint permits personal first and last name edits. Business
              fields are displayed from the API and remain read-only.
            </p>
          </form>
        </ResourceState>
      </Card>
      <Card title="Change password">
        <form onSubmit={changePassword} className={`${grid} max-w-3xl`}>
          <Field label="Current password" required>
            <Input
              type="password"
              required
              value={address.current_password || ""}
              onChange={(e) => setAddress({ ...address, current_password: e.target.value })}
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
          <Field label="Confirm password" required>
            <Input
              type="password"
              required
              minLength={8}
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
            />
          </Field>
          <ActionError message={error} />
          <Button disabled={busy}>Change password</Button>
        </form>
      </Card>
    </div>
  );
}
