"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { useUpdateEmployeeMutation } from "@/store/api/employeesApi";
import { useGetEmployeeInvitationsQuery, useManageEmployeeInvitationMutation } from "@/store/api/employeeInvitationsApi";
import { SectionCard, SearchInput, EmptyState, UserAvatar, RoleBadge, StatusBadge, compactField, type TableColumn } from "@/components/ui/WorkspaceTable";
import type { EmployeeList, Employee, EmployeeChange, Invitation } from "../employee.types";
import { employeeError, roleLabels } from "../employee.utils";
import { EmployeeDetail } from "./EmployeeDetail";
import { exportTeam } from "./teamExport";
type Row = {
  id: string;
  member: Employee;
  invitation?: never;
} | {
  id: string;
  invitation: Invitation;
  member?: never;
};
export function EmployeeDirectory({ organizationId, data, exportRequest, selected, setSelected }: {
  organizationId: string;
  data: EmployeeList;
  exportRequest: number;
  selected: string | null;
  setSelected: (id: string | null) => void;
}) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [update, { isLoading }] = useUpdateEmployeeMutation();
  const [manage, { isLoading: managing }] = useManageEmployeeInvitationMutation();
  const invitations = useGetEmployeeInvitationsQuery({ organizationId, page }, { skip: !data.allowedRoles.length });
  const rows: Row[] = [
    ...data.members.map((member) => ({ id: `member-${member.id}`, member })),
    ...(invitations.currentData?.invitations ?? []).filter((i) => i.status === "PENDING" || i.status === "EXPIRED").map((invitation) => ({ id: `invite-${invitation.id}`, invitation })),
  ];
  const filtered = rows.filter((r) => {
    const name = r.member ? `${r.member.user.firstName} ${r.member.user.lastName} ${r.member.user.email} ${r.member.user.phone ?? ""}` : r.invitation.email;
    const rowStatus = r.member?.status ?? (r.invitation?.status === "PENDING" ? "INVITED" : "EXPIRED");
    return name.toLowerCase().includes(search.toLowerCase()) && (!role || (r.member?.role ?? r.invitation?.role) === role) && (!status || rowStatus === status);
  });
  const lastExport = useRef(exportRequest);
  useEffect(() => {
    if (lastExport.current === exportRequest) return;
    lastExport.current = exportRequest;
    exportTeam(filtered.map((r) => r.member ? [r.member.user.firstName + " " + r.member.user.lastName, r.member.user.email, r.member.user.phone ?? "", roleLabels[r.member.role], r.member.status] : ["", r.invitation.email, "", roleLabels[r.invitation.role], r.invitation.status === "PENDING" ? "INVITED" : "EXPIRED"]));
  }, [exportRequest, filtered]);
  async function change(member: Employee, change: EmployeeChange) {
    if (!window.confirm(`Update access for ${member.user.email}?`))
      return;
    setError("");
    try {
      await update({ organizationId, id: member.id, change }).unwrap();
    }
    catch (error) {
      setError(employeeError(error));
    }
  }
  async function act(id: string, action: "resend" | "revoke") {
    if (!window.confirm(`${action === "revoke" ? "Revoke" : "Resend"} this invitation?`))
      return;
    setError("");
    try {
      await manage({ organizationId, id, action }).unwrap();
    }
    catch (error) {
      setError(employeeError(error));
    }
  }
  const member = data.members.find((m) => m.id === selected);
  if (member)
    return <EmployeeDetail organizationId={organizationId} member={member} allowedRoles={data.allowedRoles} busy={isLoading} onChange={change} onBack={() => setSelected(null)} error={error} />;
  const columns: TableColumn<Row>[] = [
    {
      key: "member", header: "Member", render: (r) => {
        const user = r.member?.user ?? { firstName: "", lastName: "", email: r.invitation?.email ?? "" };
        return <button type="button" disabled={!r.member} onClick={() => r.member && setSelected(r.member.id)} className="flex items-center gap-3 text-left"><UserAvatar {...user} /><div className="min-w-0"><p className="font-medium">{r.member ? `${user.firstName} ${user.lastName}` : user.email}</p><p className="text-xs text-muted-foreground">{r.member ? user.email : "Invitation"}</p></div></button>;
      }
    },
    { key: "role", header: "Role", render: (r) => <RoleBadge role={roleLabels[r.member?.role ?? r.invitation!.role]} /> },
    { key: "status", header: "Status", render: (r) => r.invitation?.status === "PENDING" ? <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs text-amber-400"><span className="size-1.5 rounded-full bg-current" />Invited</span> : <StatusBadge status={r.member?.status ?? "EXPIRED"} /> },
    { key: "phone", header: "Phone", render: (r) => <span className="text-muted-foreground">{r.member?.user.phone || "—"}</span> },
    { key: "active", header: "Last active", render: () => <span className="text-muted-foreground">—</span> },
    { key: "actions", header: "Actions", render: (r) => <details className="relative" onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()}><summary aria-label="Actions" className="flex cursor-pointer list-none justify-end p-2"><MoreHorizontal className="size-4" /></summary><div className="min-w-32 rounded-md border border-border bg-popover p-2 text-xs">{r.member ? <button onClick={() => setSelected(r.member!.id)}>View / manage</button> : r.invitation.canManage ? <div className="grid gap-2"><button disabled={managing} onClick={() => void act(r.invitation!.id, "resend")}>Resend</button><button disabled={managing} onClick={() => void act(r.invitation!.id, "revoke")}>Revoke</button></div> : <span>Read only</span>}</div></details> },
  ];
  return (<SectionCard>
    <div className="flex flex-wrap items-center gap-2 border-b border-border p-3"><div style={{ flex: "1 1 240px", minWidth: 0 }}><SearchInput value={search} onChange={setSearch} /></div><select aria-label="Filter role" className={compactField} style={{ flex: "0 1 170px", minWidth: 120 }} value={role} onChange={(e) => setRole(e.target.value)}><option value="">All roles</option>{Object.entries(roleLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select><select aria-label="Filter status" className={compactField} style={{ flex: "0 1 155px", minWidth: 120 }} value={status} onChange={(e) => setStatus(e.target.value)}><option value="">All statuses</option>{["ACTIVE", "INVITED", "SUSPENDED", "EXPIRED", "REMOVED"].map((s) => <option key={s} value={s}>{s[0] + s.slice(1).toLowerCase()}</option>)}</select></div>

    {error && <p role="alert" className="p-3 text-sm text-destructive">{error}</p>}
    {invitations.isError && <p role="alert" className="p-3 text-sm text-destructive">Unable to load invitations. <button onClick={() => void invitations.refetch()}>Retry</button></p>}
    <div className="w-full overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-border">{columns.map((column) => <th key={column.key} className="whitespace-nowrap px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">{column.header}</th>)}</tr></thead><tbody>{filtered.length ? filtered.map((row) => <tr key={row.id} className={`border-b border-border/50 last:border-b-0 ${row.member ? "cursor-pointer transition-colors hover:bg-muted/50 focus-within:bg-muted/50" : ""}`} onClick={() => row.member && setSelected(row.member.id)}>{columns.map((column) => <td key={column.key} className="px-4 py-3 align-middle">{column.render(row)}</td>)}</tr>) : <tr><td colSpan={columns.length}><EmptyState title="No members found" description="Adjust your filters or invite a new member." /></td></tr>}</tbody></table></div>
    {(page > 1 || (invitations.currentData?.invitations.length ?? 0) >= 50) && <div className="flex items-center justify-end gap-2 border-t border-border p-3 text-xs"><span>Invitation page {page}</span><button aria-label="Previous invitation page" disabled={page === 1 || invitations.isFetching} onClick={() => setPage(page - 1)}><ChevronLeft className="size-4" /></button><button aria-label="Next invitation page" disabled={invitations.isFetching || (invitations.currentData?.invitations.length ?? 0) < 50 || page >= 10000} onClick={() => setPage(page + 1)}><ChevronRight className="size-4" /></button></div>}
  </SectionCard>);
}
