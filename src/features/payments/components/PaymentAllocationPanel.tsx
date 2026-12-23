import { useState } from "react";
import { ArrowRight, CheckCircle2, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/SelectField";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import type { PaymentInvoiceOption, PaymentRecord } from "../payments.types";
import {
  canAllocatePayment,
  validatePaymentAllocation,
} from "../payments.utils";

export function PaymentAllocationPanel({
  record,
  invoiceOptions,
  preview,
}: {
  record: PaymentRecord;
  invoiceOptions: readonly PaymentInvoiceOption[];
  preview: boolean;
}) {
  const [invoiceId, setInvoiceId] = useState("");
  const [amount, setAmount] = useState("");
  const [notice, setNotice] = useState("");
  const selected = invoiceOptions.find((row) => row.id === invoiceId);
  return (
    <section className="wt-surface">
      <header className="space-y-1 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Allocate to Invoice</h2>
        <p className="text-xs text-muted-foreground">
          Apply payment to an open invoice for this customer
        </p>
      </header>
      {record.unallocatedAmount === 0 ? (
        <RecordEmpty
          icon={<CheckCircle2 className="size-5" />}
          message="Fully allocated"
          detail="This payment has been fully allocated to invoices."
        />
      ) : !canAllocatePayment(record) ? (
        <RecordEmpty
          icon={<CreditCard className="size-5" />}
          message="Payment is not available for allocation"
        />
      ) : !preview ? (
        <RecordEmpty message="Allocation data is not connected yet" />
      ) : !invoiceOptions.length ? (
        <RecordEmpty
          message="No open invoices"
          detail="This customer has no eligible invoices in the preview."
        />
      ) : (
        <form
          className="space-y-3 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            const error = validatePaymentAllocation(
              record,
              invoiceOptions,
              invoiceId,
              amount,
            );
            setNotice(
              error ??
                "Development preview — no payment was allocated. No change was saved.",
            );
          }}
        >
          <label className="block space-y-1.5 text-sm font-medium">
            <span>Invoice</span>
            <SelectField
              required
              value={invoiceId}
              onChange={(event) => {
                setInvoiceId(event.target.value);
                setNotice("");
              }}
            >
              <option value="">Select invoice...</option>
              {invoiceOptions.map((invoice) => (
                <option key={invoice.id} value={invoice.id}>
                  {invoice.number} — Balance:{" "}
                  {formatCurrency(invoice.balanceDue)}
                </option>
              ))}
            </SelectField>
          </label>
          <label className="block space-y-1.5 text-sm font-medium">
            <span>Amount to Allocate</span>
            <input
              className={`${compactField} w-full`}
              required
              type="number"
              min="0.01"
              step="0.01"
              max={Math.min(
                record.unallocatedAmount,
                selected?.balanceDue ?? record.unallocatedAmount,
              )}
              placeholder={record.unallocatedAmount.toFixed(2)}
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value);
                setNotice("");
              }}
            />
          </label>
          {notice && (
            <p role="status" className="text-xs text-muted-foreground">
              {notice}
            </p>
          )}
          <Button
            type="submit"
            className="gap-2 text-sm"
            disabled={!invoiceId || !amount}
          >
            <ArrowRight className="size-4" /> Allocate
          </Button>
        </form>
      )}
    </section>
  );
}
