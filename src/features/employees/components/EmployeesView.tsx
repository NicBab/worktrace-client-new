"use client";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useGetEmployeesQuery } from "@/store/api/employeesApi";
import { EmployeeDirectory } from "./EmployeeDirectory";
import { EmployeeInvitations } from "./EmployeeInvitations";
import { employeeError } from "../employee.utils";
export function EmployeesView() {
  const organizationId = useAppSelector(selectActiveOrganizationId);
  const { currentData, isError, error, refetch } = useGetEmployeesQuery(organizationId ?? "", { skip: !organizationId, refetchOnMountOrArgChange: true });
  return <div className="space-y-6 wt-animate-in"><header><p className="text-xs text-muted-foreground">Administration / Team</p><h1 className="text-2xl font-semibold">Team</h1><p className="text-sm text-muted-foreground">Manage members, roles, and invitations across your organization.</p></header>
    {!organizationId ? <p>Select an organization.</p> : isError ? <p role="alert">{employeeError(error)} <button className="text-primary" onClick={()=>void refetch()}>Retry</button></p> : !currentData ? <p>Loading team…</p> : <div key={organizationId} className="space-y-6"><div className="grid gap-3 sm:grid-cols-3">{[ ["Total members",currentData.members.length], ["Active",currentData.members.filter(m=>m.status==="ACTIVE").length], ["Suspended",currentData.members.filter(m=>m.status==="SUSPENDED").length] ].map(([label,count])=><div key={label} className="rounded-xl border bg-card p-4"><p className="text-sm text-muted-foreground">{label}</p><p className="text-2xl font-semibold">{count}</p></div>)}</div><EmployeeDirectory organizationId={organizationId} data={currentData}/>{currentData.allowedRoles.length>0 && <EmployeeInvitations organizationId={organizationId} allowedRoles={currentData.allowedRoles}/>}</div>}
  </div>;
}
