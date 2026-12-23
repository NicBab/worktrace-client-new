import { RolesView } from "./RolesView";

export async function RolesWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_ROLES_PREVIEW === "true"
  ) {
    const { rolesPreview } = await import("@/fixtures/roles-preview");
    return <RolesView previewData={rolesPreview} />;
  }
  return <RolesView />;
}
