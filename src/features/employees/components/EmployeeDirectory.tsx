"use client";
import { useState } from "react";
import { useUpdateEmployeeMutation } from "@/store/api/employeesApi";
import type { EmployeeList, Employee, EmployeeChange } from "../employee.types";
import { employeeError, fieldClass, roleLabels } from "../employee.utils";
export function EmployeeDirectory({ organizationId, data }: { organizationId: string; data: EmployeeList }) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [update, { isLoading }] = useUpdateEmployeeMutation();
  const rows = data.members.filter(m => `${m.user.firstName} ${m.user.lastName} ${m.user.email}`.toLowerCase().includes(search.toLowerCase()) && (!role || m.role === role) && (!status || m.status === status));
  async function change(member: Employee, change: EmployeeChange) {
    if (!window.confirm(`Update access for ${member.user.email}?`)) return;
    setError("");
    try { await update({ organizationId, id: member.id, change }).unwrap(); } catch (e) { setError(employeeError(e)); }
  }
  return <section className="rounded-xl border bg-card p-4 space-y-4">
    <div className="flex flex-wrap gap-3"><input className={fieldClass} aria-label="Search members" placeholder="Search members…" value={search} onChange={e => setSearch(e.target.value)} />
    <select className={fieldClass} aria-label="Filter role" value={role} onChange={e => setRole(e.target.value)}><option value="">All roles</option>{Object.entries(roleLabels).map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select>
    <select className={fieldClass} aria-label="Filter status" value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{["ACTIVE","SUSPENDED","REMOVED"].map(s => <option key={s}>{s}</option>)}</select></div>
    {error && <p role="alert" className="text-destructive">{error}</p>}
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-muted-foreground"><tr>{["Member","Role","Status","Joined","Actions"].map(h => <th className="p-3" key={h}>{h}</th>)}</tr></thead><tbody>{rows.map(m => <tr key={m.id} className="border-t"><td className="p-3"><div className="font-medium">{m.user.firstName} {m.user.lastName}</div><div className="text-xs text-muted-foreground">{m.user.email}</div></td><td className="p-3">{m.canManage ? <select aria-label={`Role for ${m.user.email}`} className={fieldClass} disabled={isLoading} value={m.role} onChange={e => { const next = data.allowedRoles.find(r => r === e.target.value); if (next) void change(m,{role:next}); }}>{data.allowedRoles.map(r => <option key={r} value={r}>{roleLabels[r]}</option>)}</select> : roleLabels[m.role]}</td><td className="p-3"><span className="rounded-full bg-muted px-2 py-1 text-xs">{m.status}</span></td><td className="p-3">{m.joinedAt ? new Date(m.joinedAt).toLocaleDateString() : "—"}</td><td className="p-3">{m.canManage && <div className="flex gap-3"><button disabled={isLoading} className="text-primary" onClick={() => void change(m,{status:m.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE"})}>{m.status === "ACTIVE" ? "Suspend" : "Reactivate"}</button><button disabled={isLoading} className="text-destructive" onClick={() => void change(m,{status:"REMOVED"})}>Remove</button></div>}</td></tr>)}</tbody></table></div>
    {!rows.length && <p className="p-6 text-center text-muted-foreground">No matching members.</p>}
  </section>;
}
