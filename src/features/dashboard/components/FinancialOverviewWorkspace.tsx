import { DollarSign } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { FinancialOverviewMetrics } from "./FinancialOverviewMetrics";
import { FinancialOverviewNavigation } from "./FinancialOverviewNavigation";
import { FinancialOverviewPanels } from "./FinancialOverviewPanels";

export async function FinancialOverviewWorkspace() {
  const preview =
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true";
  const data = preview
    ? (await import("@/fixtures/financial-overview-preview"))
        .financialOverviewPreview
    : undefined;

  return (
    <section className="space-y-5">
      <PageHeader
        title="Financial Overview"
        description="Track estimates, invoices, payments, and profitability across your organization."
        breadcrumbs={[]}
        icon={<DollarSign className="size-4" />}
      />
      <p className="text-xs text-muted-foreground" role="status">
        {preview
          ? "Development preview · sample records only."
          : "Financial data is not connected yet."}
      </p>
      <FinancialOverviewMetrics data={data} />
      <FinancialOverviewNavigation />
      <FinancialOverviewPanels data={data} />
    </section>
  );
}
