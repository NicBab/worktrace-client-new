import { ChangeOrderDetail } from "./ChangeOrderDetail";
import { ChangeOrdersView } from "./ChangeOrdersView";

export async function ChangeOrdersWorkspace({
  changeOrderId,
}: {
  changeOrderId?: string;
}) {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { changeOrderPreviewRecords } =
      await import("@/fixtures/change-orders-preview");
    if (changeOrderId)
      return (
        <ChangeOrderDetail
          detail={changeOrderPreviewRecords.find(
            (record) => record.id === changeOrderId,
          )}
          preview
        />
      );
    return <ChangeOrdersView records={changeOrderPreviewRecords} preview />;
  }
  return changeOrderId ? <ChangeOrderDetail /> : <ChangeOrdersView />;
}
