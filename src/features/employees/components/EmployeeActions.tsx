"use client";
import { useRef, useState } from "react";
import { Pencil, X } from "lucide-react";
import { AssignmentEditor } from "@/features/locations/LocationControls";
import { useAppSelector } from "@/store/hooks";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { Employee, EmployeeChange, ManageableRole } from "../employee.types";
import { roleLabels } from "../employee.utils";

export function EmployeeActions({ member, allowedRoles, busy, onChange }: {
  member: Employee; allowedRoles: ManageableRole[]; busy: boolean;
  onChange: (member: Employee, change: EmployeeChange) => Promise<void>;
}) {
  const organizationId = useAppSelector(s => s.workspace.activeOrganizationId);
  const dialog = useRef<HTMLDialogElement>(null);
  const [role, setRole] = useState(member.role);
  const [status, setStatus] = useState(member.status);
  const roleChanged = role !== member.role;
  const statusChanged = status !== member.status;
  const nextRole = allowedRoles.find(value => value === role);
  const canSave = member.canManage && !busy && (roleChanged || statusChanged) && (!roleChanged || !!nextRole) && !(roleChanged && statusChanged);
  const field = `${compactField} w-full`;
  return <>
    <button type="button" className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => { setRole(member.role); setStatus(member.status); dialog.current?.showModal(); }}><Pencil className="size-4" /> Edit</button>
    <dialog ref={dialog} className="fixed inset-0 m-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/70" style={{ width: 500, maxWidth: "calc(100% - 32px)", maxHeight: "calc(100dvh - 32px)", overflowY: "auto" }}>
      <header className="flex items-start justify-between gap-3"><div><h2 className="flex items-center gap-2 text-lg font-semibold"><Pencil className="size-4" /> Edit team member</h2><p className="mt-1 text-sm text-muted-foreground">Update this member's profile, role, and status.</p></div><button type="button" aria-label="Close" onClick={() => dialog.current?.close()}><X className="size-4" /></button></header>
      <form style={{ display: "grid", gap: 20, marginTop: 24 }} onSubmit={async e => { e.preventDefault(); if (!canSave) return; if (roleChanged && nextRole) await onChange(member, { role: nextRole }); else if (statusChanged) await onChange(member, { status }); dialog.current?.close(); }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 12 }}>
          <label className="grid gap-2 text-sm">First name *<input className={field} value={member.user.firstName} readOnly /></label>
          <label className="grid gap-2 text-sm">Last name<input className={field} value={member.user.lastName} readOnly /></label>
        </div>
        <label className="grid gap-2 text-sm">Email *<input className={field} type="email" value={member.user.email} readOnly /></label>
        <label className="grid gap-2 text-sm">Phone<input className={field} type="tel" value={member.user.phone ?? ""} readOnly /></label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 12 }}>
          <label className="grid gap-2 text-sm">Role<select className={field} value={role} disabled={!member.canManage || busy} onChange={e => { const value = allowedRoles.find(r => r === e.target.value); if (value) setRole(value); else setRole(member.role); }}>{!allowedRoles.some(r => r === member.role) && <option value={member.role}>{roleLabels[member.role]}</option>}{allowedRoles.map(r => <option key={r} value={r}>{roleLabels[r]}</option>)}</select></label>
          <label className="grid gap-2 text-sm">Status<select className={field} value={status} disabled={!member.canManage || busy} onChange={e => { const value = e.target.value; if (value === "ACTIVE" || value === "SUSPENDED" || value === "REMOVED") setStatus(value); }}><option value="ACTIVE">Active</option><option value="SUSPENDED">Suspended</option><option value="REMOVED">Removed</option></select></label>
        </div>
        <p className="text-xs text-muted-foreground">Account identity fields are read-only. {roleChanged && statusChanged ? "Save role and status changes separately." : !member.canManage ? "You cannot manage this membership." : ""}</p>
        {member.canManage && organizationId && <details><summary className="cursor-pointer text-xs text-muted-foreground">Advanced location access</summary><AssignmentEditor primary path={`/memberships/${organizationId}/${member.id}/locations`} /></details>}
        <footer className="flex justify-end gap-2"><button type="button" className="rounded-lg border border-border px-3 py-2 text-sm" onClick={() => dialog.current?.close()}>Cancel</button><button type="submit" disabled={!canSave} className="rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50">Save changes</button></footer>
      </form>
    </dialog>
  </>;
}
