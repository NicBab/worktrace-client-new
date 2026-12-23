"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { compactField } from "@/components/ui/WorkspaceTable";
import { field, outline } from "@/components/ui/ReportEditorUI";
import { dateKey } from "@/lib/date";
import {
  expenseCategories,
  type ExpenseCategory,
  type ExpenseDraft,
  type ExpenseJobOption,
} from "@/features/expenses/expenses.types";
import { validateExpenseDraft } from "../expenses.utils";
import { ExpenseJobPicker } from "./ExpenseJobPicker";
import { ExpenseReceiptField } from "./ExpenseReceiptField";

export function ExpenseFormDialog({
  onClose,
  jobs = [],
  onSubmitPreview,
}: {
  onClose: () => void;
  jobs?: readonly ExpenseJobOption[];
  onSubmitPreview?: (draft: ExpenseDraft) => void;
}) {
  const id = useId();
  const [job, setJob] = useState<ExpenseJobOption | null>(null);
  const [category, setCategory] = useState<ExpenseCategory>("Fuel");
  const [receipt, setReceipt] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [expenseDate] = useState(() => dateKey(new Date()));

  return (
    <FormDialog title="New Expense" onClose={onClose} className="max-w-lg">
      <form
        className="mt-5 flex flex-col gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!job) {
            setStatus(
              jobs.length
                ? "Select a job number."
                : "Job data is not connected yet. No expense was submitted.",
            );
            return;
          }
          if (!receipt) {
            setStatus("Attach a receipt before submitting.");
            return;
          }
          if (onSubmitPreview) {
            const values = new FormData(event.currentTarget);
            const draft: ExpenseDraft = {
              job,
              category,
              receipt,
              amount: Number(values.get("amount")),
              expenseDate: String(values.get("expenseDate") ?? ""),
              description: String(values.get("description") ?? "").trim(),
            };
            const error = validateExpenseDraft(draft, jobs);
            if (error) {
              setStatus(error);
              return;
            }
            onSubmitPreview(draft);
            return;
          }
          setStatus(
            "Expense submission is not connected yet. No expense was submitted.",
          );
        }}
      >
        <ExpenseJobPicker
          id={`${id}-job`}
          jobs={jobs}
          selected={job}
          onSelect={(next) => {
            setJob(next);
            setStatus("");
          }}
        />
        <div
          className="grid grid-cols-2 gap-3"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: 12,
          }}
        >
          <div className="min-w-0 space-y-2">
            <label
              htmlFor={`${id}-amount`}
              className="block text-sm font-medium"
            >
              Total Amount <span className="text-destructive">*</span>
            </label>
            <div className="relative min-w-0">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                $
              </span>
              <input
                id={`${id}-amount`}
                name="amount"
                type="number"
                inputMode="decimal"
                step="0.01"
                min="0.01"
                required
                placeholder="0.00"
                className={`${compactField} h-11! w-full min-w-0 pl-7`}
                style={{ width: "100%", minWidth: 0 }}
              />
            </div>
          </div>
          <div className="min-w-0 space-y-2">
            <label htmlFor={`${id}-date`} className="block text-sm font-medium">
              Expense Date
            </label>
            <input
              id={`${id}-date`}
              name="expenseDate"
              required={Boolean(onSubmitPreview)}
              type="date"
              defaultValue={expenseDate}
              className={`${compactField} h-11! w-full min-w-0 px-2.5`}
              style={{ width: "100%", minWidth: 0, display: "block" }}
            />
          </div>
        </div>
        <div className="space-y-2" role="group" aria-label="Category">
          <p className="text-sm font-medium">Category</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {expenseCategories.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
                className={`min-w-0 rounded-lg border px-3 py-2.5 text-sm transition-colors wt-focus-ring ${category === value ? "border-primary bg-primary/10 font-medium text-primary" : "border-border bg-card text-muted-foreground hover:bg-accent/50"}`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>
        <ExpenseReceiptField
          file={receipt}
          onChange={(file) => {
            setReceipt(file);
            setStatus("");
          }}
        />
        <div className="space-y-2">
          <label
            htmlFor={`${id}-description`}
            className="block text-sm font-medium"
          >
            Description{" "}
            <span className="font-normal text-muted-foreground">
              (optional)
            </span>
          </label>
          <textarea
            id={`${id}-description`}
            name="description"
            rows={2}
            placeholder="What was this for?"
            className={`${field} block min-h-16 resize-none placeholder:text-muted-foreground wt-focus-ring`}
          />
        </div>
        {status && (
          <p role="status" className="text-xs text-muted-foreground">
            {status}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={`${outline} h-9 px-4 wt-focus-ring`}
          >
            Cancel
          </button>
          <Button type="submit" className="h-9 text-sm">
            Submit Expense
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
