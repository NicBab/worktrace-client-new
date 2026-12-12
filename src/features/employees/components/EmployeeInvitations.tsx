"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import { UserPlus } from "lucide-react";
import {
  RoleBadge,
  StatusBadge,
  compactField,
} from "@/components/ui/WorkspaceTable";
import { Button } from "@/components/ui/Button";
import {
  useGetEmployeeInvitationsQuery,
  useCreateEmployeeInvitationMutation,
  useManageEmployeeInvitationMutation,
} from "@/store/api/employeeInvitationsApi";
import type { ManageableRole } from "../employee.types";
import { employeeError, roleLabels } from "../employee.utils";
export function EmployeeInvitations({
  organizationId,
  allowedRoles,
}: {
  organizationId: string;
  allowedRoles: ManageableRole[];
}) {
  const [inviteOpen, setInviteOpen] = useState(false);
  const onClose = () => setInviteOpen(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(1);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (inviteOpen && !dialog?.open) dialog?.showModal();
    else if (!inviteOpen && dialog?.open) dialog.close();
  }, [inviteOpen]);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<ManageableRole>(
    allowedRoles[0] ?? "EMPLOYEE",
  );
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const { currentData, isFetching, isError, refetch } =
    useGetEmployeeInvitationsQuery({ organizationId, page });
  const [create, { isLoading: creating }] =
    useCreateEmployeeInvitationMutation();
  const [manage, { isLoading: managing }] =
    useManageEmployeeInvitationMutation();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");
    try {
      await create({ organizationId, email: email.trim(), role }).unwrap();
      setEmail("");
      setPage(1);
      setNotice("Invitation sent.");
      onClose();
    } catch (e) {
      setError(employeeError(e));
    }
  }
  async function act(id: string, action: "resend" | "revoke") {
    if (
      !window.confirm(
        `${action === "revoke" ? "Revoke" : "Resend"} this invitation?`,
      )
    )
      return;
    setError("");
    setNotice("");
    try {
      await manage({ organizationId, id, action }).unwrap();
      setNotice(
        action === "resend" ? "Invitation resent." : "Invitation revoked.",
      );
    } catch (e) {
      setError(employeeError(e));
    }
  }
  return (
    <section className="wt-surface">
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-medium">Employee invitations</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Invite and manage access to this organization.
          </p>
        </div>
        <Button
          className="h-8 px-3 py-0 text-xs"
          onClick={() => setInviteOpen(true)}
        >
          Invite member
        </Button>
      </header>
      <dialog
        ref={dialogRef}
        onCancel={onClose}
        className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-lg border border-border bg-popover p-6 text-popover-foreground shadow-xl backdrop:bg-black/60"
      >
        <h2 className="text-lg font-semibold">Invite team member</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Send an invitation to join your organization.
        </p>
        <form onSubmit={submit} className="mt-4 space-y-4">
          <label className="grid gap-1.5 text-sm font-medium">
            Email
            <input
              required
              type="email"
              className={compactField}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Role
            <select
              className={compactField}
              value={role}
              onChange={(e) => {
                const next = allowedRoles.find((r) => r === e.target.value);
                if (next) setRole(next);
              }}
            >
              {allowedRoles.map((r) => (
                <option key={r} value={r}>
                  {roleLabels[r]}
                </option>
              ))}
            </select>
          </label>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className={`${compactField} cursor-pointer`}
              onClick={onClose}
            >
              Cancel
            </button>
            <Button
              type="submit"
              className="h-9 gap-1 text-sm"
              disabled={creating || !allowedRoles.includes(role)}
            >
              <UserPlus className="h-4 w-4" />
              Send invitation
            </Button>
          </div>
        </form>
      </dialog>
      {error && (
        <p
          role="alert"
          className="cursor-pointer disabled:cursor-not-allowed text-destructive"
        >
          {error}
        </p>
      )}
      {notice && <p role="status">{notice}</p>}
      {isError ? (
        <p role="alert">
          Unable to load invitations.{" "}
          <button
            className="cursor-pointer disabled:cursor-not-allowed text-primary"
            onClick={() => void refetch()}
          >
            Retry
          </button>
        </p>
      ) : isFetching && !currentData ? (
        <p>Loading invitations…</p>
      ) : (
        <div className="overflow-x-auto">
          <table
            className="w-full text-left text-sm"
            hidden={!currentData?.invitations.length}
          >
            <thead>
              <tr>
                {["Email", "Role", "Status", "Expires", "Actions"].map((h) => (
                  <th
                    className="px-4 py-2.5 text-xs font-medium text-muted-foreground"
                    key={h}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentData?.invitations.map((i) => (
                <tr key={i.id} className="border-t border-border/50">
                  <td className="px-4 py-3">{i.email}</td>
                  <td className="px-4 py-3">
                    <RoleBadge role={roleLabels[i.role]} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={i.status} />
                  </td>
                  <td className="px-4 py-3">
                    {new Date(i.expiresAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    {i.canManage &&
                      (i.status === "PENDING" || i.status === "EXPIRED") && (
                        <div className="flex gap-3">
                          <button
                            className="cursor-pointer disabled:cursor-not-allowed text-primary"
                            disabled={managing}
                            onClick={() => void act(i.id, "resend")}
                          >
                            Resend
                          </button>
                          <button
                            className="cursor-pointer disabled:cursor-not-allowed text-destructive"
                            disabled={managing}
                            onClick={() => void act(i.id, "revoke")}
                          >
                            Revoke
                          </button>
                        </div>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {currentData?.invitations.length === 0 && (
            <p className="p-4 text-muted-foreground">
              No invitations on this page.
            </p>
          )}
        </div>
      )}
      <div className="flex items-center justify-end gap-2 px-4 pb-4 text-xs">
        <button
          className="cursor-pointer disabled:cursor-not-allowed h-8 rounded-md border border-border px-3 disabled:opacity-50"
          disabled={page === 1 || isFetching}
          onClick={() => setPage((p) => p - 1)}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button
          className="cursor-pointer disabled:cursor-not-allowed h-8 rounded-md border border-border px-3 disabled:opacity-50"
          disabled={
            isFetching ||
            (currentData?.invitations.length ?? 0) < 50 ||
            page >= 10000
          }
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </section>
  );
}
