import { RateBooksView } from "./RateBooksView";
export async function RateBooksWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { rateBooksPreview } = await import("@/fixtures/rate-books-preview");
    return <RateBooksView previewData={rateBooksPreview} />;
  }
  return <RateBooksView />;
}
