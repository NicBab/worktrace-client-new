import { formatCurrency } from "@/lib/format-currency";
import type { InvoiceDetailRecord } from "../invoices.types";

export function InvoiceTotals({ record }: { record: InvoiceDetailRecord }) {
  const { totals } = record;
  function deduction(value?: number) {
    return value === undefined ? "—" : `-${formatCurrency(value)}`;
  }
  return (
    <div className="flex justify-end">
      <dl className="wt-surface w-full space-y-1.5 p-4 text-sm tabular-nums sm:w-72">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{formatCurrency(totals?.subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Discount</dt>
          <dd>{deduction(totals?.discount)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Tax</dt>
          <dd>{formatCurrency(totals?.tax)}</dd>
        </div>
        {totals?.retainage !== undefined && totals.retainage > 0 && (
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Retainage</dt>
            <dd>{deduction(totals.retainage)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-3 border-t border-border pt-2 font-semibold">
          <dt>Total</dt>
          <dd>{formatCurrency(record.total)}</dd>
        </div>
        <div className="flex justify-between gap-3 text-muted-foreground">
          <dt>Paid</dt>
          <dd>{formatCurrency(totals?.paid)}</dd>
        </div>
        <div className="flex justify-between gap-3 text-muted-foreground">
          <dt>Credits</dt>
          <dd>{deduction(totals?.credits)}</dd>
        </div>
        <div className="flex justify-between gap-3 border-t border-border pt-2 font-semibold">
          <dt>Balance Due</dt>
          <dd>{formatCurrency(record.balanceDue)}</dd>
        </div>
      </dl>
    </div>
  );
}
