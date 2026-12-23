import { SectionCard } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import type { PaymentRecord } from "../payments.types";

export function PaymentSummary({ record }: { record: PaymentRecord }) {
  return (
    <SectionCard title="Payment Summary">
      <dl className="space-y-2 p-4 text-sm tabular-nums">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Total Amount</dt>
          <dd className="font-medium">{formatCurrency(record.amount)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Allocated</dt>
          <dd className="font-medium text-emerald-400 [.theme-light_&]:text-emerald-700">
            {formatCurrency(record.allocatedAmount)}
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Unallocated</dt>
          <dd className="font-medium text-amber-400 [.theme-light_&]:text-amber-700">
            {formatCurrency(record.unallocatedAmount)}
          </dd>
        </div>
      </dl>
    </SectionCard>
  );
}
