"use client";
import { UsersRound } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useGetEmployeesQuery } from "@/store/api/employeesApi";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmployeeDirectory } from "./EmployeeDirectory";
import { EmployeeInvitations } from "./EmployeeInvitations";
import { employeeError } from "../employee.utils";
export function EmployeesView() {
  const organizationId = useAppSelector(selectActiveOrganizationId);
  return organizationId ? (
    <OrganizationTeam key={organizationId} organizationId={organizationId} />
  ) : (
    <p>Select an organization.</p>
  );
}
function OrganizationTeam({ organizationId }: { organizationId: string }) {
  const { currentData, isError, error, refetch } = useGetEmployeesQuery(
    organizationId,
    { refetchOnMountOrArgChange: true },
  );
  return (
    <div className="space-y-6 wt-animate-in">
      <PageHeader
        breadcrumbs={["Administration", "Team"]}
        title="Team"
        description="Manage members, roles, and invitations across your organization."
        icon={<UsersRound className="h-4 w-4" />}
      />
      {isError ? (
        <p role="alert">
          {employeeError(error)}{" "}
          <button className="text-primary" onClick={() => void refetch()}>
            Retry
          </button>
        </p>
      ) : !currentData ? (
        <p className="text-sm text-muted-foreground">Loading team…</p>
      ) : (
        <>
          {currentData.allowedRoles.length > 0 && (
            <EmployeeInvitations
              organizationId={organizationId}
              allowedRoles={currentData.allowedRoles}
            />
          )}
          <button
            className="h-8 rounded-md border border-input px-3 text-xs font-medium hover:bg-accent"
            onClick={() => void refetch()}
          >
            Refresh members
          </button>
          <EmployeeDirectory
            organizationId={organizationId}
            data={currentData}
          />
        </>
      )}
    </div>
  );
}
