"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardList } from "lucide-react";
import {
  SectionCard,
  compactField,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { SelectField } from "@/components/ui/SelectField";
import { RecordBadge } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import { priorities, statuses } from "@/features/work-orders/work-orders.types";
import type { DashboardWorkOrder } from "../dashboard.types";

const columns: TableColumn<DashboardWorkOrder>[] = [
  {
    key: "workOrder",
    header: "Work Order",
    render: (row) => (
      <div>
        <Link
          href="/work-orders"
          className="font-medium hover:text-primary wt-focus-ring"
        >
          {row.title}
        </Link>
        <p className="mt-0.5 font-mono text-xs text-muted-foreground">
          {row.workOrderNumber}
        </p>
      </div>
    ),
  },
  {
    key: "customer",
    header: "Customer",
    render: (row) => row.customerName || "—",
  },
  {
    key: "schedule",
    header: "Scheduled",
    render: (row) =>
      formatDateLabel(row.scheduledStartAt, {
        hour: "numeric",
        minute: "2-digit",
      }),
  },
  { key: "crew", header: "Crew", render: (row) => row.assignedCrewName || "—" },
  {
    key: "priority",
    header: "Priority",
    render: (row) => <RecordBadge status={priorities[row.priority]} />,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <RecordBadge status={statuses[row.status]} />,
  },
];

export function DashboardWorkOrders({
  items,
}: {
  items?: readonly DashboardWorkOrder[];
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const filtered = (items ?? []).filter(
    (row) =>
      [
        row.title,
        row.workOrderNumber,
        row.customerName,
        row.assignedCrewName,
      ].some((value) =>
        value.toLowerCase().includes(search.trim().toLowerCase()),
      ) &&
      (!status || row.status === status),
  );

  return (
    <SectionCard
      className="min-w-0 xl:col-span-2"
      title="Today's Work Orders"
      description={
        items
          ? `${filtered.length} of ${items.length} scheduled`
          : "— of — scheduled"
      }
      actions={
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2 sm:w-auto">
          <input
            aria-label="Search today's work orders"
            placeholder="Search..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={!items}
            className={
              compactField +
              " min-w-0 flex-1 text-xs disabled:opacity-60 sm:w-32"
            }
          />
          <div className="min-w-0 w-32">
            <SelectField
              aria-label="Work order status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              disabled={!items}
              className="text-xs disabled:opacity-60"
            >
              <option value="">All statuses</option>
              {Object.entries(statuses).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
      }
    >
      {filtered.length ? (
        <DataTable columns={columns} data={filtered} empty={null} />
      ) : (
        <div className="flex min-h-[150px] flex-col items-center justify-center gap-4 px-5 py-6 text-center">
          <span className="grid size-12 place-items-center rounded-xl border border-border bg-muted/30 text-muted-foreground">
            <ClipboardList className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-medium">
              {!items
                ? "Work orders unavailable"
                : search || status
                  ? "No matching work orders"
                  : "No work orders today"}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {!items
                ? "Business data not connected yet."
                : search || status
                  ? "Try another search or status."
                  : "Nothing scheduled for today. Use Dispatch to plan work."}
            </p>
          </div>
        </div>
      )}
    </SectionCard>
  );
}
