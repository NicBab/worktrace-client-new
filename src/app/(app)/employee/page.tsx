"use client";
import { HardHat } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useGetEmployeesQuery } from "@/store/api/employeesApi";
import { StatusBadge, RoleBadge } from "@/components/ui/WorkspaceTable";
import { roleLabels, employeeError } from "@/features/employees/employee.utils";
export default function Page() {
  const id = useAppSelector(selectActiveOrganizationId);
  const q = useGetEmployeesQuery(id ?? "", { skip: !id });
  return (
    <div className="space-y-6 wt-animate-in">
      <PageHeader
        breadcrumbs={["Portal", "Employee Portal"]}
        title="Employee Portal"
        description="Office oversight of employee access and field personnel."
        icon={<HardHat className="size-4" />}
      />
      <section className="wt-surface p-4">
        <h2 className="text-sm font-medium mb-3">Employee access</h2>
        {!id ? (
          <p>Select an organization.</p>
        ) : q.isError ? (
          <p role="alert">{employeeError(q.error)}</p>
        ) : !q.currentData ? (
          <p>Loading employees…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  {["Employee", "Role", "Status"].map((h) => (
                    <th key={h} className="p-3 text-xs text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {q.currentData.members.map((m) => (
                  <tr key={m.id} className="border-t border-border">
                    <td className="p-3">
                      {m.user.firstName} {m.user.lastName}
                      <p className="text-xs text-muted-foreground">
                        {m.user.email}
                      </p>
                    </td>
                    <td>
                      <RoleBadge role={roleLabels[m.role]} />
                    </td>
                    <td>
                      <StatusBadge status={m.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
