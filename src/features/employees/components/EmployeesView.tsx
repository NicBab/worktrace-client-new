"use client";
import { useState } from "react";
import { UsersRound, UserPlus, Download } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useGetEmployeesQuery } from "@/store/api/employeesApi";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { EmployeeDirectory } from "./EmployeeDirectory";
import { EmployeeInvitations } from "./EmployeeInvitations";
import { employeeError } from "../employee.utils";
export function EmployeesView() {
  const organizationId = useAppSelector(selectActiveOrganizationId);
  return organizationId ? (<OrganizationTeam key={organizationId} organizationId={organizationId} />) : (<p>Select an organization.</p>);
}
function OrganizationTeam({ organizationId }: {
  organizationId: string;
}) {
  const { currentData, isError, error, refetch } = useGetEmployeesQuery(organizationId, { refetchOnMountOrArgChange: true });
  const [selected, setSelected] = useState<string | null>(null);
  const [exportRequest, setExportRequest] = useState(0);
  const [inviteOpen, setInviteOpen] = useState(false);
  return (<div className="wt-animate-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
    {!selected && <PageHeader breadcrumbs={["Administration", "Team"]} title="Team" description="Manage members, roles, and invitations across your organization." icon={<UsersRound className="size-4" />} actions={<div className="flex items-center gap-2"><Button className="gap-2 border border-border !bg-transparent !text-foreground hover:!bg-muted" onClick={() => setExportRequest((n) => n + 1)} disabled={!currentData}><Download className="size-4" /> Export</Button>{currentData?.allowedRoles.length ? (<Button className="h-9 gap-2 text-sm" onClick={() => setInviteOpen(true)}>
      <UserPlus className="size-4" /> Invite member
    </Button>) : null}</div>} />}
    {isError ? (<p role="alert">{employeeError(error)} <button onClick={() => void refetch()}>Retry</button></p>) : !currentData ? (<p className="text-sm text-muted-foreground">Loading team…</p>) : (<>
      {inviteOpen && <EmployeeInvitations organizationId={organizationId} allowedRoles={currentData.allowedRoles} onClose={() => setInviteOpen(false)} />}
      <EmployeeDirectory organizationId={organizationId} data={currentData} exportRequest={exportRequest} selected={selected} setSelected={setSelected} />
    </>)}
  </div>);
}
