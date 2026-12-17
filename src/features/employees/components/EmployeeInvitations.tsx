"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";
import { Button } from "@/components/ui/Button";
import { useCreateEmployeeInvitationMutation } from "@/store/api/employeeInvitationsApi";
import type { ManageableRole } from "../employee.types";
import { employeeError, roleLabels } from "../employee.utils";
export function EmployeeInvitations({ organizationId, allowedRoles, onClose }: {
    organizationId: string;
    allowedRoles: ManageableRole[];
    onClose: () => void;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [email, setEmail] = useState("");
    const [role, setRole] = useState<ManageableRole>(allowedRoles.includes("EMPLOYEE") ? "EMPLOYEE" : allowedRoles[0] ?? "EMPLOYEE");
    const [error, setError] = useState("");
    const [create, { isLoading }] = useCreateEmployeeInvitationMutation();
    useEffect(() => { if (!dialog.current?.open)
        dialog.current?.showModal(); }, []);
    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        try {
            await create({ organizationId, email: email.trim(), role }).unwrap();
            onClose();
        }
        catch (error) {
            setError(employeeError(error));
        }
    }
    return (<dialog ref={dialog} onCancel={onClose} aria-label="Invite team member" className="fixed inset-0 m-auto rounded-xl border border-border bg-popover p-6 text-popover-foreground shadow-xl backdrop:bg-black/80" style={{ width: "calc(100% - 32px)", maxWidth: 480, maxHeight: "90dvh", overflowY: "auto" }}>
      <button type="button" aria-label="Close" onClick={onClose} className="absolute right-4 top-4 text-muted-foreground"><X className="size-4"/></button>
      <h2 className="text-lg font-semibold">Invite team member</h2>
      <p className="mt-1 text-sm text-muted-foreground">Send an invitation to join the active organization.</p>
      <form onSubmit={submit} style={{ display: "grid", gap: 16, marginTop: 20 }}>
        <label className="grid gap-1.5 text-sm font-medium">Email<input autoFocus required type="email" className={`${compactField} w-full`} value={email} onChange={(e) => setEmail(e.target.value)}/></label>
        <label className="grid gap-1.5 text-sm font-medium">Role<select className={`${compactField} w-full`} value={role} onChange={(e) => { const next = allowedRoles.find((r) => r === e.target.value); if (next)
        setRole(next); }}>{allowedRoles.map((r) => <option key={r} value={r}>{roleLabels[r]}</option>)}</select></label>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div className="flex justify-end"><Button type="submit" className="h-9 text-sm" disabled={isLoading || !allowedRoles.includes(role)}>{isLoading ? "Sending…" : "Send invitation"}</Button></div>
      </form>
    </dialog>);
}
