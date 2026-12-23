import { RefreshCw } from "lucide-react";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type { FinancialOverviewData } from "../financial-overview.types";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function FinancialOverviewPanels({
  data,
}: {
  data?: FinancialOverviewData;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <section className="wt-surface flex flex-col">
        <header className="border-b border-border px-4 py-3">
          <h2 className="text-sm font-medium">Overdue Invoices</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Invoices past their due date with outstanding balances
          </p>
        </header>
        {data?.overdueInvoices.length ? (
          <div className="space-y-2 p-4">
            {data.overdueInvoices.map((invoice) => (
              <div
                key={invoice.number}
                className="flex flex-wrap justify-between gap-2 rounded-md px-2 py-2"
              >
                <div>
                  <p className="text-sm font-medium">{invoice.number}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {invoice.customer}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-destructive">
                    {currency.format(invoice.amount)}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Due {formatDateLabel(invoice.dueDate)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <RecordEmpty
            message={
              data ? "No overdue invoices" : "Invoice data is not connected yet"
            }
          />
        )}
      </section>
      <section className="wt-surface flex flex-col">
        <header className="border-b border-border px-4 py-3">
          <h2 className="text-sm font-medium">Accounting Sync Issues</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Failed exports and sync conflicts
          </p>
        </header>
        {data?.syncIssues.length ? (
          <ul className="space-y-2 p-4 text-sm">
            {data.syncIssues.map((issue) => (
              <li key={issue.id}>{issue.description}</li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <RecordEmpty
              icon={<RefreshCw className="size-5" />}
              message={
                data ? "No sync issues" : "Accounting sync is not connected yet"
              }
              detail={data ? "All accounting exports are healthy." : undefined}
            />
          </div>
        )}
      </section>
    </div>
  );
}
