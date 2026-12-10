"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useGetEmployeeInvitationsQuery, useCreateEmployeeInvitationMutation, useManageEmployeeInvitationMutation } from "@/store/api/employeeInvitationsApi";
import type { ManageableRole } from "../employee.types";
import { employeeError, fieldClass, roleLabels } from "../employee.utils";
export function EmployeeInvitations({ organizationId, allowedRoles }: { organizationId: string; allowedRoles: ManageableRole[] }) {
  const [page,setPage] = useState(1);
  const [email,setEmail] = useState("");
  const [role,setRole] = useState<ManageableRole>(allowedRoles[0] ?? "EMPLOYEE");
  const [error,setError] = useState("");
  const [notice,setNotice] = useState("");
  const { currentData, isFetching, isError, refetch } = useGetEmployeeInvitationsQuery({organizationId,page});
  const [create,{isLoading:creating}] = useCreateEmployeeInvitationMutation();
  const [manage,{isLoading:managing}] = useManageEmployeeInvitationMutation();
  async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setError(""); setNotice(""); try { await create({organizationId,email:email.trim(),role}).unwrap(); setEmail(""); setPage(1); setNotice("Invitation sent."); } catch(e) { setError(employeeError(e)); } }
  async function act(id: string, action: "resend" | "revoke") { if (!window.confirm(`${action === "revoke" ? "Revoke" : "Resend"} this invitation?`)) return; setError(""); setNotice(""); try { await manage({organizationId,id,action}).unwrap(); setNotice(action === "resend" ? "Invitation resent." : "Invitation revoked."); } catch(e) { setError(employeeError(e)); } }
  return <section className="rounded-xl border bg-card p-4 space-y-4"><h2 className="font-semibold">Employee invitations</h2><form onSubmit={submit} className="flex flex-wrap items-end gap-3"><label className="grid gap-1 text-sm">Email<input required type="email" className={fieldClass} value={email} onChange={e=>setEmail(e.target.value)} /></label><label className="grid gap-1 text-sm">Role<select className={fieldClass} value={role} onChange={e=>{const next=allowedRoles.find(r=>r===e.target.value); if(next)setRole(next);}}>{allowedRoles.map(r=><option key={r} value={r}>{roleLabels[r]}</option>)}</select></label><Button type="submit" disabled={creating || !allowedRoles.includes(role)}>Invite member</Button></form>
    {error && <p role="alert" className="text-destructive">{error}</p>}{notice && <p role="status">{notice}</p>}
    {isError ? <p role="alert">Unable to load invitations. <button className="text-primary" onClick={()=>void refetch()}>Retry</button></p> : isFetching && !currentData ? <p>Loading invitations…</p> : <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{["Email","Role","Status","Expires","Actions"].map(h=><th className="p-3 text-muted-foreground" key={h}>{h}</th>)}</tr></thead><tbody>{currentData?.invitations.map(i=><tr key={i.id} className="border-t"><td className="p-3">{i.email}</td><td className="p-3">{roleLabels[i.role]}</td><td className="p-3">{i.status}</td><td className="p-3">{new Date(i.expiresAt).toLocaleDateString()}</td><td className="p-3">{i.canManage && (i.status === "PENDING" || i.status === "EXPIRED") && <div className="flex gap-3"><button className="text-primary" disabled={managing} onClick={()=>void act(i.id,"resend")}>Resend</button><button className="text-destructive" disabled={managing} onClick={()=>void act(i.id,"revoke")}>Revoke</button></div>}</td></tr>)}</tbody></table>{currentData?.invitations.length===0 && <p className="p-4 text-muted-foreground">No invitations on this page.</p>}</div>}
    <div className="flex items-center gap-4 text-sm"><button disabled={page===1 || isFetching} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page}</span><button disabled={isFetching || (currentData?.invitations.length ?? 0)<50 || page>=10000} onClick={()=>setPage(p=>p+1)}>Next</button></div></section>;
}
