"use client";

import { useState } from "react";
import { Plus, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState, SectionCard } from "@/components/ui/WorkspaceTable";
import { useAppSelector } from "@/store/hooks";
import type { PreviewRole, RoleDraft, RolesPreview } from "../roles.types";
import {
  duplicateRoleName,
  samePermissions,
  togglePreviewPermission,
} from "../roles.utils";
import { CreateRoleDialog } from "./CreateRoleDialog";
import { PermissionMatrix } from "./PermissionMatrix";
import { RoleList } from "./RoleList";

type RoleDialog = { mode: "new" } | { mode: "duplicate"; role: PreviewRole };

export function RolesView({ previewData }: { previewData?: RolesPreview }) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return (
    <RolesBoard
      key={JSON.stringify([organizationId, locationId])}
      previewData={organizationId ? previewData : undefined}
    />
  );
}
function RolesBoard({ previewData }: { previewData?: RolesPreview }) {
  const [roles, setRoles] = useState(previewData?.roles ?? []);
  const [selectedId, setSelectedId] = useState(previewData?.roles[0]?.id ?? "");
  const [draft, setDraft] = useState<readonly string[]>(
    previewData?.roles[0]?.permissions ?? [],
  );
  const [dialog, setDialog] = useState<RoleDialog | null>(null);
  const selected = roles.find((role) => role.id === selectedId);
  const dirty = !!selected && !samePermissions(selected.permissions, draft);

  function selectRole(role: PreviewRole) {
    if (dirty || role.id === selectedId) return;
    setSelectedId(role.id);
    setDraft(role.permissions);
  }
  function createPreviewRole(input: RoleDraft) {
    if (!previewData || !dialog || dirty) return;
    const source = dialog.mode === "duplicate" ? dialog.role : undefined;
    const role: PreviewRole = {
      ...input,
      id: `preview-role-${crypto.randomUUID()}`,
      color: source?.color ?? "#6366f1",
      isSystem: false,
      permissions: [...(source?.permissions ?? [])],
    };
    setRoles((previous) => [...previous, role]);
    setSelectedId(role.id);
    setDraft(role.permissions);
    setDialog(null);
  }
  function savePreviewPermissions() {
    if (!previewData || !selected || selected.isSystem || !dirty) return;
    setRoles((previous) =>
      previous.map((role) =>
        role.id === selected.id ? { ...role, permissions: [...draft] } : role,
      ),
    );
  }
  return (
    <section className="space-y-5">
      <PageHeader
        breadcrumbs={["Administration", "Roles & Permissions"]}
        title="Roles & Permissions"
        description="Define what each role can do across modules. System roles are protected."
        icon={<ShieldCheck className="size-4" />}
        actions={
          <Button
            className="h-8 gap-1.5 px-3 text-xs"
            disabled={!previewData || dirty}
            onClick={() => setDialog({ mode: "new" })}
          >
            <Plus className="size-3.5" aria-hidden="true" /> Create role
          </Button>
        }
      />
      {previewData && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample permissions only. Changes are temporary
          and cannot grant or revoke actual access.
        </p>
      )}
      {previewData && selected ? (
        <div className="grid gap-4 lg:grid-cols-4">
          <RoleList
            roles={roles}
            selectedId={selected.id}
            disabled={dirty}
            onSelect={selectRole}
          />
          <div className="min-w-0 lg:col-span-3">
            <PermissionMatrix
              role={selected}
              modules={previewData.modules}
              draft={draft}
              dirty={dirty}
              onToggle={(module, action) =>
                setDraft((previous) =>
                  togglePreviewPermission(selected, previous, module, action),
                )
              }
              onDuplicate={() =>
                setDialog({ mode: "duplicate", role: selected })
              }
              onCancel={() => setDraft(selected.permissions)}
              onSave={savePreviewPermissions}
            />
          </div>
        </div>
      ) : (
        <SectionCard>
          <EmptyState
            icon={ShieldCheck}
            title="Custom role management is not connected yet."
            description="The existing server-enforced membership roles and permissions remain unchanged."
          />
        </SectionCard>
      )}
      {previewData && dialog && (
        <CreateRoleDialog
          roles={roles}
          initialDraft={
            dialog.mode === "duplicate"
              ? {
                  name: duplicateRoleName(dialog.role, roles),
                  description: dialog.role.description,
                }
              : undefined
          }
          onClose={() => setDialog(null)}
          onCreate={createPreviewRole}
        />
      )}
    </section>
  );
}
