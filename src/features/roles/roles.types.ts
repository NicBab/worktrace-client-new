export const permissionActions = [
  { key: "view", label: "View" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
  { key: "delete", label: "Delete" },
  { key: "approve", label: "Approve" },
  { key: "dispatch", label: "Dispatch" },
  { key: "export", label: "Export" },
  { key: "manage_settings", label: "Manage" },
] as const;

export type PermissionAction = (typeof permissionActions)[number]["key"];
export interface PreviewPermissionModule {
  key: string;
  label: string;
  actions: readonly PermissionAction[];
}
export interface PreviewRole {
  id: string;
  name: string;
  description: string;
  color: string;
  isSystem: boolean;
  permissions: readonly string[];
}
export interface RoleDraft {
  name: string;
  description: string;
}
export interface RolesPreview {
  modules: readonly PreviewPermissionModule[];
  roles: readonly PreviewRole[];
}
