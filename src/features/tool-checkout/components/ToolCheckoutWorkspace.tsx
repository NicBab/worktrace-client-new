import { ToolCheckoutView } from "./ToolCheckoutView";

export async function ToolCheckoutWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_TOOL_CHECKOUT_PREVIEW === "true"
  ) {
    const {
      toolCheckoutPreview,
      toolCheckoutPreviewAsOf,
      toolCheckoutPreviewTools,
    } = await import("@/fixtures/tool-checkout-preview");

    return (
      <ToolCheckoutView
        checkouts={toolCheckoutPreview}
        tools={toolCheckoutPreviewTools}
        asOf={toolCheckoutPreviewAsOf}
        preview
      />
    );
  }

  return <ToolCheckoutView />;
}
