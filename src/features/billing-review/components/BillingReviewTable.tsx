"use client";

import { useState } from "react";
import { CheckCircle2, Pause, Search } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import { SelectField } from "@/components/ui/SelectField";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type {
  BillingCandidate,
  BillingReviewAction,
} from "../billing-review.types";
import {
  billingMethodLabels,
  billingSourceLabels,
  billingStatusLabels,
  canReviewBillingCandidate,
  filterBillingCandidates,
} from "../billing-review.utils";
import { BillingMethodBadge, BillingStatusBadge } from "./BillingReviewBadges";

const columns: ExportableColumn<BillingCandidate>[] = [
  {
    key: "date",
    header: "Date",
    render: (r) => formatDateLabel(r.displayDate),
    exportValue: (r) => r.displayDate,
  },
  {
    key: "customer",
    header: "Customer",
    render: (r) => r.customerName,
    exportValue: (r) => r.customerName,
  },
  {
    key: "workOrder",
    header: "Work Order",
    className: "whitespace-nowrap",
    render: (r) => r.workOrderNumber,
    exportValue: (r) => r.workOrderNumber,
  },
  {
    key: "type",
    header: "Type",
    render: (r) => billingSourceLabels[r.sourceType],
    exportValue: (r) => billingSourceLabels[r.sourceType],
  },
  {
    key: "description",
    header: "Description",
    render: (r) => r.sourceDescription,
    exportValue: (r) => r.sourceDescription,
  },
  {
    key: "method",
    header: "Method",
    render: (r) => <BillingMethodBadge method={r.billingMethod} />,
    exportValue: (r) => billingMethodLabels[r.billingMethod],
  },
  {
    key: "amount",
    header: "Amount",
    className: "text-right whitespace-nowrap",
    render: (r) => formatCurrency(r.proposedAmount),
    exportValue: (r) => r.proposedAmount,
  },
  {
    key: "margin",
    header: "Margin",
    className: "text-right whitespace-nowrap",
    render: (r) => `${r.marginPercent.toFixed(1)}%`,
    exportValue: (r) => r.marginPercent,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <BillingStatusBadge status={r.status} />,
    exportValue: (r) => billingStatusLabels[r.status],
  },
];

export function BillingReviewTable({
  records,
  onOpen,
  onAction,
}: {
  records?: readonly BillingCandidate[];
  onOpen?: (record: BillingCandidate) => void;
  onAction?: (record: BillingCandidate, action: BillingReviewAction) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const allColumns: ExportableColumn<BillingCandidate>[] = [
    ...columns,
    {
      key: "actions",
      header: "Actions",
      render: (record) =>
        canReviewBillingCandidate(record) && (
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={`Approve ${record.sourceDescription}`}
              title="Approve for invoice"
              disabled={!onAction}
              className="grid size-7 place-items-center rounded-md text-emerald-400 hover:bg-emerald-500/10 wt-focus-ring disabled:opacity-50 [.theme-light_&]:text-emerald-700"
              onClick={(event) => {
                event.stopPropagation();
                onAction?.(record, "approve");
              }}
            >
              <CheckCircle2 className="size-4" />
            </button>
            <button
              type="button"
              aria-label={`Hold ${record.sourceDescription}`}
              title="Hold billing candidate"
              disabled={!onAction}
              className="grid size-7 place-items-center rounded-md text-destructive hover:bg-destructive/10 wt-focus-ring disabled:opacity-50"
              onClick={(event) => {
                event.stopPropagation();
                onAction?.(record, "hold");
              }}
            >
              <Pause className="size-4" />
            </button>
          </div>
        ),
    },
  ];
  return (
    <ExportableTable
      title="All Billing Candidates"
      columns={allColumns}
      rows={filterBillingCandidates(records ?? [], search, status)}
      filename="billing-candidates.csv"
      onOpen={onOpen}
      empty={
        <RecordEmpty
          message={
            records
              ? "No billing candidates found"
              : "Billing data is not connected yet"
          }
        />
      }
      controls={
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="relative min-w-40 flex-1 sm:w-56">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              aria-label="Search billing candidates"
              placeholder="Search billing candidates..."
              className={`${compactField} w-full pl-9`}
              value={search}
              disabled={!records}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <div className="w-full sm:w-40">
            <SelectField
              aria-label="Filter by status"
              value={status}
              disabled={!records}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="">All Statuses</option>
              {Object.entries(billingStatusLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
      }
    />
  );
}
