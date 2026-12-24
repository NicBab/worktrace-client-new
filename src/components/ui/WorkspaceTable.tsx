import type { ReactNode } from "react";
import { Search, X, UsersRound, type LucideIcon } from "lucide-react";
export const compactField =
  "h-9 rounded-md border border-input bg-background px-3 text-sm wt-focus-ring";
export function SectionCard({
  children,
  title,
  description,
  actions,
  className = "",
}: {
  children: ReactNode;
  title?: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`wt-surface flex flex-col ${className}`}>
      {title && (
        <header className="border-b border-border px-4 py-3 text-sm font-medium">
          {description || actions ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2>{title}</h2>
                {description && (
                  <p className="mt-1 text-xs font-normal text-muted-foreground">
                    {description}
                  </p>
                )}
              </div>
              {actions}
            </div>
          ) : (
            title
          )}
        </header>
      )}
      {children}
    </section>
  );
}
export function SearchInput({
  value,
  onChange,
  placeholder = "Search members…",
  label = "Search members",
  disabled = false,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
}) {
  return (
    <div className="relative flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <input
        aria-label={label}
        placeholder={placeholder}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${compactField} w-full pl-9 pr-8`}
      />
      {value && !disabled && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
export interface TableColumn<T> {
  key: string;
  header: string;
  className?: string;
  render: (row: T) => ReactNode;
}
export function DataTable<T extends { id: string }>({
  columns,
  data,
  empty,
  onRowClick,
}: {
  columns: TableColumn<T>[];
  data: T[];
  empty: ReactNode;
  onRowClick?: (row: T) => void;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {columns.map((c) => (
              <th
                key={c.key}
                className={`whitespace-nowrap px-4 py-2.5 text-left text-xs font-medium text-muted-foreground ${c.className ?? ""}`}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length ? (
            data.map((row) => (
              <tr
                key={row.id}
                tabIndex={onRowClick ? 0 : undefined}
                onClick={
                  onRowClick
                    ? (event) => {
                        if (
                          event.target instanceof Element &&
                          event.target.closest(
                            "a, button, input, select, textarea",
                          )
                        ) {
                          return;
                        }
                        onRowClick(row);
                      }
                    : undefined
                }
                onKeyDown={
                  onRowClick
                    ? (event) => {
                        if (
                          event.target === event.currentTarget &&
                          (event.key === "Enter" || event.key === " ")
                        ) {
                          event.preventDefault();
                          onRowClick(row);
                        }
                      }
                    : undefined
                }
                className={`border-b border-border/50 last:border-b-0${onRowClick ? " cursor-pointer hover:bg-muted/30 wt-focus-ring" : ""}`}
              >
                {columns.map((c) => (
                  <td
                    key={c.key}
                    className={`px-4 py-3 align-middle ${c.className ?? ""}`}
                  >
                    {c.render(row)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length}>{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export function EmptyState({
  title,
  description,
  icon: Icon = UsersRound,
}: {
  title: string;
  description: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-muted/40 text-muted-foreground ring-1 ring-border">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-medium">{title}</h3>
      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}
export function UserAvatar({
  firstName,
  lastName,
  email,
}: {
  firstName: string;
  lastName: string;
  email: string;
}) {
  return (
    <span
      aria-hidden="true"
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-primary/10 text-xs font-medium text-primary"
    >
      {(
        `${firstName[0] ?? ""}${lastName[0] ?? ""}` || email.slice(0, 2)
      ).toUpperCase()}
    </span>
  );
}
const roleColors: Record<string, string> = {
  Owner: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  Administrator: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "Project Manager": "bg-violet-500/10 text-violet-400 border-violet-500/20",
  Supervisor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Employee: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  Accounting: "bg-pink-500/10 text-pink-400 border-pink-500/20",
};
export function RoleBadge({ role }: { role: string }) {
  return (
    <span
      className={`inline-flex rounded-md border px-2 py-0.5 text-xs font-medium ${roleColors[role] ?? "bg-muted text-muted-foreground border-border"}`}
    >
      {role}
    </span>
  );
}
export function StatusBadge({ status }: { status: string }) {
  const color = ["ACTIVE", "ACCEPTED"].includes(status)
    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
    : ["PENDING", "EXPIRED"].includes(status)
      ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
      : ["SUSPENDED", "REMOVED", "REVOKED"].includes(status)
        ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
        : "bg-muted text-muted-foreground border-border";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${color}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}
