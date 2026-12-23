import { EstimateCreate } from "./EstimateCreate";
import { EstimateDetail } from "./EstimateDetail";
import { EstimatesView } from "./EstimatesView";

export async function EstimatesWorkspace({
  estimateId,
  create = false,
}: {
  estimateId?: string;
  create?: boolean;
}) {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const {
      estimatePreviewRecords,
      estimatePreviewPipeline,
      estimatePreviewCustomers,
      getEstimatePreviewDetail,
    } = await import("@/fixtures/estimates-preview");
    if (create)
      return (
        <EstimateCreate
          customers={estimatePreviewCustomers}
          preview
          initialDate="2026-12-23"
        />
      );
    if (estimateId)
      return (
        <EstimateDetail detail={getEstimatePreviewDetail(estimateId)} preview />
      );
    return (
      <EstimatesView
        records={estimatePreviewRecords}
        pipeline={estimatePreviewPipeline}
        preview
      />
    );
  }
  if (create) return <EstimateCreate />;
  if (estimateId) return <EstimateDetail />;
  return <EstimatesView />;
}
