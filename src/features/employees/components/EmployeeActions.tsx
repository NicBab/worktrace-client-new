"use client";

import { AssignmentEditor } from "@/features/locations/LocationControls";
import { useAppSelector } from "@/store/hooks";
import { useRef } from "react";
import { MoreHorizontal, X } from "lucide-react";
import type {
  Employee,
  EmployeeChange,
  ManageableRole,
} from "../employee.types";
import { roleLabels } from "../employee.utils";
import { compactField } from "@/components/ui/WorkspaceTable";

interface EmployeeActionsProps {
  member: Employee;
  allowedRoles: ManageableRole[];
  busy: boolean;
  onChange: (member: Employee, change: EmployeeChange) => Promise<void>;
}

export function EmployeeActions({
  member,
  allowedRoles,
  busy,
  onChange,
}: EmployeeActionsProps) {
  const organizationId = useAppSelector(s=>s.workspace.activeOrganizationId);
  const dialog = useRef<HTMLDialogElement>(null);
  function apply(change: EmployeeChange) {
    dialog.current?.close();
    void onChange(member, change);
  }
  return (
    <>
      <button
        type="button"
        aria-label={`Actions for ${member.user.email}`}
        title="Member details and actions"
        className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground"
        onClick={() => dialog.current?.showModal()}
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>
      <dialog
        ref={dialog}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-border bg-card p-5 text-foreground shadow-xl backdrop:bg-black/60"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold">Member details</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="rounded-md p-1 hover:bg-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="text-sm font-medium">
          {member.user.firstName} {member.user.lastName}
        </p>
        <p className="mb-4 text-xs text-muted-foreground">
          {member.user.email}
        </p>
        <label className="block text-xs text-muted-foreground">
          Role
          <select
            className={`${compactField} mt-1 w-full`}
            value={member.role}
            disabled={!member.canManage || busy}
            onChange={(event) => {
              const role = allowedRoles.find(
                (value) => value === event.target.value,
              );
              if (role && role !== member.role) apply({ role });
            }}
          >
            {!allowedRoles.some((role) => role === member.role) && (
              <option value={member.role}>{roleLabels[member.role]}</option>
            )}
            {allowedRoles.map((role) => (
              <option key={role} value={role}>
                {roleLabels[role]}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-3 text-xs text-muted-foreground">
          Status: {member.status}
        </p>
        {member.canManage && organizationId && <AssignmentEditor primary path={`/memberships/${organizationId}/${member.id}/locations`} />}
        {member.canManage ? (
          <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
            <button
              type="button"
              disabled={busy}
              className="rounded-md border border-border px-3 py-2 text-xs hover:bg-accent"
              onClick={() =>
                apply({
                  status: member.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
                })
              }
            >
              {member.status === "ACTIVE" ? "Suspend" : "Reactivate"}
            </button>
            <button
              type="button"
              disabled={busy}
              className="rounded-md border border-border px-3 py-2 text-xs text-destructive hover:bg-accent"
              onClick={() => apply({ status: "REMOVED" })}
            >
              Remove member
            </button>
          </div>
        ) : (
          <p className="mt-4 text-xs text-muted-foreground">
            This membership is read-only for your current account.
          </p>
        )}
      </dialog>
    </>
  );
}
