"use client";
import { useState } from "react";
import { EmployeeActions } from "./EmployeeActions";
import { useUpdateEmployeeMutation } from "@/store/api/employeesApi";
import {
  DataTable,
  SectionCard,
  SearchInput,
  EmptyState,
  UserAvatar,
  RoleBadge,
  StatusBadge,
  compactField,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import type { EmployeeList, Employee, EmployeeChange } from "../employee.types";
import { employeeError, roleLabels } from "../employee.utils";
export function EmployeeDirectory({
  organizationId,
  data,
}: {
  organizationId: string;
  data: EmployeeList;
}) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [update, { isLoading }] = useUpdateEmployeeMutation();
  const rows = data.members.filter(
    (m) =>
      `${m.user.firstName} ${m.user.lastName} ${m.user.email}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (!role || m.role === role) &&
      (!status || m.status === status),
  );
  async function change(member: Employee, change: EmployeeChange) {
    if (!window.confirm(`Update access for ${member.user.email}?`)) return;
    setError("");
    try {
      await update({ organizationId, id: member.id, change }).unwrap();
    } catch (e) {
      setError(employeeError(e));
    }
  }
  const columns: TableColumn<Employee>[] = [
    {
      key: "member",
      header: "Member",
      render: (m) => (
        <div className="flex items-center gap-3">
          <UserAvatar {...m.user} />
          <div className="min-w-0">
            <p className="truncate font-medium">
              {m.user.firstName} {m.user.lastName}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {m.user.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (m) => <RoleBadge role={roleLabels[m.role]} />,
    },
    {
      key: "status",
      header: "Status",
      render: (m) => <StatusBadge status={m.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      render: (m) => (
        <EmployeeActions
          member={m}
          allowedRoles={data.allowedRoles}
          busy={isLoading}
          onChange={change}
        />
      ),
    },
  ];
  return (
    <SectionCard>
      <div className="flex flex-col gap-2 border-b border-border p-3 sm:flex-row">
        <SearchInput value={search} onChange={setSearch} />
        <select
          aria-label="Filter role"
          className={`${compactField} w-full sm:w-44`}
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="">All roles</option>
          {Object.entries(roleLabels).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
        <select
          aria-label="Filter status"
          className={`${compactField} w-full sm:w-40`}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All statuses</option>
          {["ACTIVE", "SUSPENDED", "REMOVED"].map((s) => (
            <option key={s} value={s}>
              {s[0] + s.slice(1).toLowerCase()}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <p role="alert" className="p-3 text-sm text-destructive">
          {error}
        </p>
      )}
      <DataTable
        columns={columns}
        data={rows}
        empty={
          <EmptyState
            title="No members found"
            description="Adjust your filters or invite a new member."
          />
        }
      />
    </SectionCard>
  );
}
