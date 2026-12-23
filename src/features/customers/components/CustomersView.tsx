"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Users,
  Globe,
  Plus,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Building2,
  UserPlus,
  PauseCircle,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useCustomersQuery } from "@/store/api/customersApi";
import { authApi } from "@/store/api/authApi";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";
import { employeeError } from "@/features/employees/employee.utils";
import { CustomerAccess } from "./CustomerAccess";
import { CustomerFormDialog } from "./CustomerFormDialog";
import { customerTypes, customerStatuses, label } from "../customer.config";
import { CustomerDetail } from "./CustomerDetail";
import {
  CustomerStatus,
  ExportCustomers,
  displayCustomerNumber,
} from "./CustomerPresentation";
import type { Customer, CustomerPreview } from "../customer.types";
export function CustomersView({
  portal = false,
  preview,
}: { portal?: boolean; preview?: CustomerPreview } = {}) {
  const id = useAppSelector(selectActiveOrganizationId);
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return id ? (
    <Workspace
      key={JSON.stringify([id, locationId, portal])}
      organizationId={id}
      portal={portal}
      preview={portal ? undefined : preview}
    />
  ) : (
    <p>Select an organization.</p>
  );
}
function Workspace({
  organizationId,
  portal,
  preview,
}: {
  organizationId: string;
  portal: boolean;
  preview?: CustomerPreview;
}) {
  const router = useRouter();
  const [page, setPage] = useState(1),
    [search, setSearch] = useState(""),
    [selected, setSelected] = useState<string | null>(null),
    [detailId, setDetailId] = useState<string | null>(null),
    [editing, setEditing] = useState(false),
    [editId, setEditId] = useState<string | undefined>(),
    [status, setStatus] = useState(""),
    [customerTypeName, setType] = useState("");
  const accessDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && accessDialog.current && !accessDialog.current.open)
      accessDialog.current.showModal();
  }, [selected]);
  const query = useCustomersQuery(
    {
      organizationId,
      page,
      search: search || undefined,
      status: status || undefined,
      customerTypeName: customerTypeName || undefined,
    },
    { skip: !!preview },
  );
  const session = authApi.endpoints.currentUser.useQuery("office");
  const role = session.currentData?.memberships.find(
    (m) => m.organizationId === organizationId,
  )?.role;
  const canManage =
    !preview &&
    role !== undefined &&
    ["OWNER", "ADMIN", "MANAGER"].includes(role);
  const rows = preview
    ? preview.customers.filter(
        (c) =>
          [c.name, c.customerNumber, c.email, c.phone, c.city]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (!status || c.status === status) &&
          (!customerTypeName || c.customerTypeName === customerTypeName),
      )
    : (query.currentData?.customers ?? []);
  const metrics = useCustomersQuery(
    { organizationId, page: 1 },
    { skip: portal || !!preview },
  );
  const metricRows = preview?.customers ?? metrics.currentData?.customers;
  const detail = rows.find((r) => r.id === detailId);
  function open(row?: Customer) {
    setEditId(row?.id);
    setEditing(true);
  }
  if (!portal && detail)
    return (
      <>
        <CustomerDetail
          key={detail.id}
          customer={detail}
          preview={preview?.details[detail.id]}
          canManage={canManage}
          back={() => setDetailId(null)}
          edit={() => open(detail)}
        />
        {editing && (
          <CustomerFormDialog
            organizationId={organizationId}
            customer={detail}
            close={() => setEditing(false)}
          />
        )}
      </>
    );
  return (
    <div className="space-y-6 wt-animate-in">
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 flex-1 space-y-1.5">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-1 hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </button>
            <span className="opacity-50">/</span>
            <span className="text-foreground">
              {portal ? "Customer Portal" : "Customers"}
            </span>
          </nav>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              {portal ? (
                <Globe className="size-4" />
              ) : (
                <Users className="size-4" />
              )}
            </span>
            <h1 className="text-xl font-semibold tracking-tight">
              {portal ? "Customer Portal" : "Customers"}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            {portal
              ? "Manage customer access and invitations."
              : "Your commercial source of truth for every company receiving service."}
          </p>
        </div>
        {!portal && (
          <div className="flex shrink-0 items-center gap-2">
            <ExportCustomers rows={rows} />
            {canManage && (
              <Button
                className="!h-8 !gap-1 !px-3 !py-0 !text-xs"
                onClick={() => open()}
              >
                <Plus className="size-3.5" />
                New Customer
              </Button>
            )}
          </div>
        )}
      </header>
      {editing && (
        <CustomerFormDialog
          organizationId={organizationId}
          customer={rows.find((r) => r.id === editId)}
          close={() => setEditing(false)}
        />
      )}
      {!portal && (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            {
              title: "Total Customers",
              icon: Users,
              value: metricRows?.length,
              tone: "text-primary",
            },
            {
              title: "Active",
              icon: Building2,
              value: metricRows?.filter((r) => r.status === "active").length,
              tone: "text-emerald-500",
            },
            {
              title: "Prospects",
              icon: UserPlus,
              value: metricRows?.filter((r) => r.status === "prospect").length,
              tone: "text-sky-500",
            },
            {
              title: "On Hold / Inactive",
              icon: PauseCircle,
              value: metricRows?.filter(
                (r) => r.status === "on_hold" || r.status === "inactive",
              ).length,
              tone: "text-muted-foreground",
            },
          ].map((m) => (
            <div key={m.title} className="wt-surface p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-muted-foreground">
                {m.title}
                <m.icon className={`size-4 ${m.tone}`} />
              </div>
              <p className="mt-1 text-2xl font-semibold">
                {metricRows && metricRows.length < 50 ? m.value : "—"}
              </p>
            </div>
          ))}
        </div>
      )}
      <section className="wt-surface overflow-hidden">
        <header className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              aria-label="Search customers"
              placeholder="Search customers…"
              className={compactField + " w-full !pl-9"}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
                setSelected(null);
              }}
            />
          </div>
          <select
            aria-label="Status"
            className={compactField + " sm:w-40 cursor-pointer"}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
              setSelected(null);
            }}
          >
            <option value="">All statuses</option>
            {customerStatuses.map((v) => (
              <option key={v} value={v}>
                {label(v)}
              </option>
            ))}
          </select>
          <select
            aria-label="Type"
            className={compactField + " sm:w-44 cursor-pointer"}
            value={customerTypeName}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
              setSelected(null);
            }}
          >
            <option value="">All types</option>
            {customerTypes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </header>
        {!preview && query.isError ? (
          <p role="alert" className="p-4">
            {employeeError(query.error)}
          </p>
        ) : !preview && !query.currentData ? (
          <p className="p-4">Loading customers…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] lg:min-w-[850px] text-left text-sm">
              <thead>
                <tr>
                  {[
                    "Customer",
                    "Type",
                    "Contact",
                    "Location",
                    "Status",
                    "Updated",
                    ...(portal ? ["Actions"] : []),
                  ].map((h) => (
                    <th
                      key={h}
                      className={`px-4 py-2.5 text-xs font-medium text-muted-foreground ${h === "Type" ? "hidden md:table-cell" : ["Location", "Updated"].includes(h) ? "hidden lg:table-cell" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.id}
                    onClick={portal ? undefined : () => setDetailId(r.id)}
                    className={`border-t border-border/50 hover:bg-muted/30 transition-colors ${portal ? "" : "cursor-pointer"}`}
                  >
                    <td className="px-4 py-3 font-medium break-words">
                      {portal ? (
                        r.name
                      ) : (
                        <button
                          type="button"
                          className="block cursor-pointer text-left hover:text-primary"
                          onClick={(event) => {
                            event.stopPropagation();
                            setDetailId(r.id);
                          }}
                        >
                          {r.name}
                        </button>
                      )}
                      <p className="font-mono text-xs font-normal text-muted-foreground">
                        {displayCustomerNumber(r.customerNumber)}
                      </p>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                      {r.customerTypeName}
                    </td>
                    <td className="px-4 py-3 text-xs break-all">
                      {r.email ?? "—"}
                      <p className="text-xs text-muted-foreground">{r.phone}</p>
                    </td>
                    <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                      {[r.city, r.stateRegion].filter(Boolean).join(", ") ||
                        "—"}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <CustomerStatus status={r.status} />
                    </td>
                    <td className="hidden px-4 py-3 text-xs text-muted-foreground lg:table-cell">
                      {new Date(r.updatedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    {portal && (
                      <td>
                        <div className="flex flex-col items-start gap-2 px-3 py-2 sm:flex-row sm:gap-3">
                          {canManage && (
                            <>
                              <button
                                className="cursor-pointer whitespace-nowrap text-primary"
                                onClick={() => open(r)}
                              >
                                Edit
                              </button>
                              <button
                                className="cursor-pointer whitespace-nowrap text-primary"
                                onClick={() => setSelected(r.id)}
                              >
                                Manage access
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {!rows.length && (
              <div className="py-12 text-center">
                <Users className="mx-auto mb-4 size-8 text-muted-foreground" />
                <p>No customers found</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Try adjusting your filters or create a new customer.
                </p>
                {canManage && !portal && (
                  <Button className="mt-4" onClick={() => open()}>
                    New Customer
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
        {(page > 1 || rows.length >= 50) && (
          <div className="flex items-center justify-end gap-3 border-t border-border p-3 text-sm">
            <button
              type="button"
              aria-label="Previous page"
              title="Previous page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              disabled={page === 1 || query.isFetching}
              onClick={() => {
                setPage((p) => p - 1);
                setSelected(null);
              }}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-muted-foreground">Page {page}</span>
            <button
              type="button"
              aria-label="Next page"
              title="Next page"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              disabled={rows.length < 50 || query.isFetching}
              onClick={() => {
                setPage((p) => p + 1);
                setSelected(null);
              }}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
      {selected && canManage && rows.some((r) => r.id === selected) && (
        <dialog
          ref={accessDialog}
          onClose={() => setSelected(null)}
          aria-labelledby="customer-access-title"
          className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/60"
        >
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id="customer-access-title" className="text-lg font-semibold">
                Manage access
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {rows.find((r) => r.id === selected)?.name} — Portal access
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={() => accessDialog.current?.close()}
              className="rounded-md p-1 hover:bg-accent"
            >
              <X className="size-4" />
            </button>
          </div>
          <CustomerAccess key={selected} id={selected} />
        </dialog>
      )}
    </div>
  );
}
