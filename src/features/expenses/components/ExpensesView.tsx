"use client";

import { useState } from "react";
import { CircleCheck, Clock, List, Plus, Receipt } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { SearchInput } from "@/components/ui/WorkspaceTable";
import { useAppSelector } from "@/store/hooks";
import { formatCurrency } from "@/lib/format-currency";
import { dateKey } from "@/lib/date";
import type {
  ExpenseDraft,
  ExpenseRecord,
  ExpenseReviewDecision,
  ExpenseTab,
  ExpenseWorkspaceData,
} from "../expenses.types";
import {
  expenseTotals,
  filterExpenses,
  reviewPreviewExpense,
  validateExpenseDraft,
} from "../expenses.utils";
import { ExpenseFormDialog } from "./ExpenseFormDialog";
import { ExpenseList } from "./ExpenseList";
import { ExpenseDetailDialog } from "./ExpenseDetailDialog";
import { ExpenseReviewDialog } from "./ExpenseReviewDialog";

const tabs = [
  { key: "all", label: "All", icon: List },
  { key: "pending", label: "Pending", icon: Clock },
  { key: "approved", label: "Approved", icon: CircleCheck },
] as const;

type ExpenseDialog =
  | { kind: "new" }
  | { kind: "detail"; id: string }
  | { kind: "review"; id: string; decision: ExpenseReviewDecision };

export function ExpensesView({
  previewData,
}: {
  previewData?: ExpenseWorkspaceData;
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return (
    <ExpensesBoard
      key={JSON.stringify([organizationId, locationId])}
      previewData={organizationId ? previewData : undefined}
    />
  );
}

function ExpensesBoard({
  previewData,
}: {
  previewData?: ExpenseWorkspaceData;
}) {
  const [records, setRecords] = useState(previewData?.records);
  const [tab, setTab] = useState<ExpenseTab>("all");
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState<ExpenseDialog | null>(null);
  const [sequence, setSequence] = useState(1);
  const totals = records ? expenseTotals(records) : undefined;
  const selected =
    dialog && "id" in dialog
      ? records?.find((record) => record.id === dialog.id)
      : undefined;

  function submitPreview(draft: ExpenseDraft) {
    if (
      !previewData ||
      dialog?.kind !== "new" ||
      validateExpenseDraft(draft, previewData.jobs)
    )
      return;
    const record: ExpenseRecord = {
      id: `preview-new-${crypto.randomUUID()}`,
      number: `EXP-PREVIEW-${String(sequence).padStart(4, "0")}`,
      amount: Math.round(draft.amount * 100) / 100,
      category: draft.category,
      status: "Submitted",
      memberName: "Preview user",
      expenseDate: draft.expenseDate,
      customerName: draft.job.customer,
      jobNumber: draft.job.number,
      jobTitle: draft.job.title,
      description: draft.description,
      currency: "USD",
      createdDate: new Date().toISOString(),
      receipt: draft.receipt,
    };
    setRecords((previous) => [record, ...(previous ?? [])]);
    setSequence((previous) => previous + 1);
    setTab("all");
    setSearch("");
    setDialog(null);
  }

  function confirmReview(reason: string) {
    if (!previewData || dialog?.kind !== "review") return;
    const { id, decision } = dialog;
    const date = dateKey(new Date());
    setRecords((previous) =>
      previous?.map((record) =>
        record.id === id
          ? reviewPreviewExpense(record, decision, reason, date)
          : record,
      ),
    );
    setDialog(null);
  }

  return (
    <section className="space-y-6">
      <PageHeader
        title="Expenses"
        description="Submit job expenses with a receipt, then track approval status."
        breadcrumbs={[]}
        icon={<Receipt className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!previewData}
            title={
              !previewData ? "Expense API is not connected yet" : undefined
            }
            onClick={() => setDialog({ kind: "new" })}
          >
            <Plus className="size-4" aria-hidden="true" /> New Expense
          </Button>
        }
      />
      {previewData && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only. Changes and receipts reset
          when leaving this page.
        </p>
      )}
      <div className="grid grid-cols-2 gap-3">
        <div className="wt-surface p-3">
          <p className="text-xs text-muted-foreground">Pending approval</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-amber-400 [.theme-light_&]:text-amber-700">
            {formatCurrency(totals?.pending)}
          </p>
        </div>
        <div className="wt-surface p-3">
          <p className="text-xs text-muted-foreground">Approved</p>
          <p className="mt-1 text-lg font-semibold tabular-nums">
            {formatCurrency(totals?.approved)}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionTabs
          tabs={tabs}
          value={tab}
          onChange={setTab}
          label="Expense status"
        />
        <div className="w-full sm:w-72">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search expenses..."
            label="Search expenses"
            disabled={!previewData}
          />
        </div>
      </div>
      <ExpenseList
        records={records && filterExpenses(records, tab, search)}
        onOpen={(record) => setDialog({ kind: "detail", id: record.id })}
        onReview={(record, decision) =>
          setDialog({ kind: "review", id: record.id, decision })
        }
      />
      {previewData && dialog?.kind === "new" && (
        <ExpenseFormDialog
          jobs={previewData.jobs}
          onClose={() => setDialog(null)}
          onSubmitPreview={submitPreview}
        />
      )}
      {selected && dialog?.kind === "detail" && (
        <ExpenseDetailDialog
          record={selected}
          onClose={() => setDialog(null)}
        />
      )}
      {selected?.status === "Submitted" && dialog?.kind === "review" && (
        <ExpenseReviewDialog
          record={selected}
          decision={dialog.decision}
          onClose={() => setDialog(null)}
          onConfirm={confirmReview}
        />
      )}
    </section>
  );
}
