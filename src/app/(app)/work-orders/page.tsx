import { WorkOrdersView } from "@/features/work-orders/components/WorkOrdersView";
export default async function Page() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_MAIN_PREVIEW === "true"
  ) {
    const { createMainPreview } = await import("@/fixtures/main-preview");
    return (
      <div className="space-y-3">
        <p className="text-xs text-muted-foreground">
          Development preview · Sample records only
        </p>
        <WorkOrdersView previewOrders={createMainPreview().orders} />
      </div>
    );
  }
  return <WorkOrdersView />;
}
