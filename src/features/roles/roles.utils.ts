import type {
  PermissionAction,
  PreviewPermissionModule,
  PreviewRole,
  RoleDraft,
} from "./roles.types";

export function permissionKey(
  module: PreviewPermissionModule,
  action: PermissionAction,
) {
  return `${module.key}.${action}`;
}
export function togglePreviewPermission(
  role: PreviewRole,
  permissions: readonly string[],
  module: PreviewPermissionModule,
  action: PermissionAction,
) {
  if (role.isSystem || !module.actions.includes(action)) return permissions;
  const key = permissionKey(module, action);
  return permissions.includes(key)
    ? permissions.filter((permission) => permission !== key)
    : [...permissions, key];
}
export function samePermissions(
  first: readonly string[],
  second: readonly string[],
) {
  return (
    first.length === second.length &&
    first.every((permission) => second.includes(permission))
  );
}
export function validateRoleDraft(
  draft: RoleDraft,
  roles: readonly PreviewRole[],
) {
  if (!draft.name.trim()) return "Enter a role name.";
  if (
    roles.some(
      (role) => role.name.toLowerCase() === draft.name.trim().toLowerCase(),
    )
  )
    return "A role with this name already exists.";
  return undefined;
}
export function duplicateRoleName(
  role: PreviewRole,
  roles: readonly PreviewRole[],
) {
  const name = `${role.name} (copy)`;
  let candidate = name;
  let suffix = 2;
  while (
    roles.some(
      (existing) => existing.name.toLowerCase() === candidate.toLowerCase(),
    )
  ) {
    candidate = `${name} ${suffix++}`;
  }
  return candidate;
}
