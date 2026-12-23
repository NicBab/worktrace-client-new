import { CrewsView } from "./CrewsView";

export async function CrewsWorkspace() {
  // Sample records must not enter a production bundle or fallback.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_CREWS_PREVIEW === "true"
  ) {
    const { crewPreviewData } = await import("@/fixtures/crews-preview");
    return <CrewsView previewData={crewPreviewData} />;
  }

  return <CrewsView />;
}
