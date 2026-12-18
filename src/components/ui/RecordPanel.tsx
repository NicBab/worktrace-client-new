"use client";
import { useState, type ReactNode } from "react";
import { FileText, Search } from "lucide-react";
import { compactField, DataTable, type TableColumn } from "./WorkspaceTable";
export const recordOutline =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-accent wt-focus-ring disabled:cursor-not-allowed disabled:opacity-50";
export function RecordEmpty({
  message,
  detail,
  icon = <FileText className="size-5" />,
}: {
  message: string;
  detail?: string;
  icon?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-xl border border-border bg-muted/30 text-muted-foreground">
        {icon}
      </span>
      <div>
        <p className="text-sm font-medium">{message}</p>
        {detail && (
          <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
        )}
      </div>
    </div>
  );
}
export function RecordBadge({
  status,
  highlighted = false,
}: {
  status: string;
  highlighted?: boolean;
}) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium ${highlighted ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
    >
      {status.replace(/_/g, " ").toLowerCase()}
    </span>
  );
}
export function RecordFields({
  fields,
  columns = 2,
}: {
  fields: { label: string; value: ReactNode; wide?: boolean }[];
  columns?: 2 | 4;
}) {
  return (
    <dl
      className={`grid gap-4 p-4 ${columns === 4 ? "sm:grid-cols-2 xl:grid-cols-4" : "sm:grid-cols-2"}`}
    >
      {fields.map(({ label, value, wide }) => (
        <div key={label} className={wide ? "col-span-full" : "min-w-0"}>
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="mt-1 break-words text-sm">{value ?? "—"}</dd>
        </div>
      ))}
    </dl>
  );
}
export function RecordMetrics({
  fields,
}: {
  fields: { label: string; value: ReactNode }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {fields.map(({ label, value }) => (
        <div className="wt-surface p-3" key={label}>
          <p className="text-xs text-muted-foreground">{label}</p>
          <div className="mt-1 text-sm font-medium">{value ?? "—"}</div>
        </div>
      ))}
    </div>
  );
}
export function RecordRow({
  title,
  subtitle,
  aside,
  onOpen,
}: {
  title: string;
  subtitle?: string;
  aside?: ReactNode;
  onOpen?: () => void;
}) {
  const content = (
    <>
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium">{title}</p>
        {subtitle && (
          <p className="mt-1 break-words font-mono text-xs text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
      {aside && (
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
          {aside}
        </div>
      )}
    </>
  );
  const cls =
    "flex w-full flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-4 text-left last:border-b-0";
  return onOpen ? (
    <button
      type="button"
      onClick={onOpen}
      className={cls + " cursor-pointer hover:bg-accent/40 wt-focus-ring"}
    >
      {content}
    </button>
  ) : (
    <div className={cls}>{content}</div>
  );
}
export function RecordPanel<T extends { id: string }>({
  items,
  noun,
  searchText,
  status,
  renderRow,
  columns,
  emptyLabel,
}: {
  items?: readonly T[];
  noun: string;
  searchText: (item: T) => string;
  status?: (item: T) => string;
  renderRow?: (item: T) => ReactNode;
  columns?: TableColumn<T>[];
  emptyLabel?: string;
}) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const statuses = Array.from(
    new Set(
      items
        ?.map((item) => status?.(item))
        .filter((value): value is string => !!value) ?? [],
    ),
  );
  const filtered = (items ?? []).filter(
    (item) =>
      searchText(item).toLowerCase().includes(search.trim().toLowerCase()) &&
      (!filter || status?.(item) === filter),
  );
  const empty = (
    <RecordEmpty
      message={
        !items
          ? "Business data is not connected yet."
          : search || filter
            ? "No matching records"
            : (emptyLabel ?? `No ${noun} yet`)
      }
    />
  );
  return (
    <section className="wt-surface overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">
          {items ? filtered.length : "—"} {noun}
        </h2>
        <div className="flex min-w-0 flex-wrap gap-2">
          <label className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label={`Search ${noun}`}
              placeholder={`Search ${noun}…`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              disabled={!items}
              className={
                compactField +
                " w-full min-w-40 pl-9 disabled:opacity-60 sm:w-56"
              }
            />
          </label>
          {status && (
            <select
              aria-label="Status"
              className={compactField + " disabled:opacity-60"}
              disabled={!items}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          )}
        </div>
      </header>
      {columns ? (
        <DataTable columns={columns} data={filtered} empty={empty} />
      ) : filtered.length ? (
        filtered.map(renderRow ?? (() => null))
      ) : (
        empty
      )}
    </section>
  );
}
export function LineItems({
  items,
  total,
  title,
  amountLabel = "Total",
}: {
  items?: readonly {
    id: string;
    description: string;
    quantity: string;
    unitPrice: string;
    amount: string;
  }[];
  total: string;
  title: string;
  amountLabel?: string;
}) {
  return (
    <section className="wt-surface overflow-hidden">
      <h2 className="border-b border-border px-4 py-3 text-sm font-medium">
        {title}
      </h2>
      {items?.length ? (
        <>
          <DataTable
            data={[...items]}
            columns={[
              {
                key: "description",
                header: "Description",
                render: (r) => r.description,
              },
              {
                key: "quantity",
                header: "Qty",
                className: "text-right",
                render: (r) => r.quantity,
              },
              {
                key: "unitPrice",
                header: "Unit Price",
                className: "text-right whitespace-nowrap",
                render: (r) => r.unitPrice,
              },
              {
                key: "amount",
                header: amountLabel,
                className: "text-right whitespace-nowrap",
                render: (r) => r.amount,
              },
            ]}
            empty={null}
          />
          <div className="flex items-center justify-end gap-10 border-t border-border p-4 text-sm">
            Total <strong className="text-lg text-primary">{total}</strong>
          </div>
        </>
      ) : (
        <RecordEmpty
          message={items ? "No line items" : "Line items are not available"}
        />
      )}
    </section>
  );
}
