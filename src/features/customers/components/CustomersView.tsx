"use client";
import { useState, type FormEvent } from "react";
import { Users, Globe } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import {
  useCustomersQuery,
  useSaveCustomerMutation,
} from "@/store/api/customersApi";
import { authApi } from "@/store/api/authApi";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";
import { employeeError } from "@/features/employees/employee.utils";
import { CustomerAccess } from "./CustomerAccess";
import type { Customer } from "../customer.types";
export function CustomersView({ portal = false }: { portal?: boolean }) {
  const id = useAppSelector(selectActiveOrganizationId);
  return id ? (
    <Workspace key={id} organizationId={id} portal={portal} />
  ) : (
    <p>Select an organization.</p>
  );
}
function Workspace({
  organizationId,
  portal,
}: {
  organizationId: string;
  portal: boolean;
}) {
  const [page, setPage] = useState(1),
    [search, setSearch] = useState(""),
    [selected, setSelected] = useState<string | null>(null),
    [editing, setEditing] = useState(false),
    [editId, setEditId] = useState<string | undefined>(),
    [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [phone, setPhone] = useState(""),
    [error, setError] = useState("");
  const query = useCustomersQuery({ organizationId, page });
  const session = authApi.endpoints.currentUser.useQuery("office");
  const role = session.currentData?.memberships.find(
    (m) => m.organizationId === organizationId,
  )?.role;
  const canManage =
    role !== undefined && ["OWNER", "ADMIN", "MANAGER"].includes(role);
  const [save, { isLoading }] = useSaveCustomerMutation();
  const rows = query.currentData?.customers ?? [];
  function open(row?: Customer) {
    setEditId(row?.id);
    setName(row?.name ?? "");
    setEmail(row?.email ?? "");
    setPhone(row?.phone ?? "");
    setError("");
    setEditing(true);
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await save({
        organizationId,
        id: editId,
        input: {
          name,
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
        },
      }).unwrap();
      setEditing(false);
    } catch (e) {
      setError(employeeError(e));
    }
  }
  return (
    <div className="space-y-6 wt-animate-in">
      <PageHeader
        breadcrumbs={[
          portal ? "Portal" : "Main",
          portal ? "Customer Portal" : "Customers",
        ]}
        title={portal ? "Customer Portal" : "Customers"}
        description={
          portal
            ? "Manage customer access and invitations."
            : "Manage customer organizations and contacts."
        }
        icon={
          portal ? <Globe className="size-4" /> : <Users className="size-4" />
        }
        actions={
          canManage && !portal ? (
            <Button onClick={() => open()}>New customer</Button>
          ) : undefined
        }
      />
      {editing && (
        <form onSubmit={submit} className="wt-surface p-4 space-y-3">
          <h2 className="font-medium">
            {editId ? "Edit customer" : "New customer"}
          </h2>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="grid gap-1 text-sm">
              Name
              <input
                required
                maxLength={200}
                className={compactField}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Email
              <input
                type="email"
                className={compactField}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm">
              Phone
              <input
                maxLength={50}
                className={compactField}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </label>
          </div>
          {error && (
            <p role="alert" className="text-destructive">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <Button type="button" onClick={() => setEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              Save customer
            </Button>
          </div>
        </form>
      )}
      <section className="wt-surface">
        <header className="flex items-center justify-between gap-3 p-4 border-b border-border">
          <h2 className="text-sm font-medium">Customer directory</h2>
          <input
            aria-label="Search current page"
            placeholder="Search current page…"
            className={compactField}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </header>
        {query.isError ? (
          <p role="alert" className="p-4">
            {employeeError(query.error)}
          </p>
        ) : !query.currentData ? (
          <p className="p-4">Loading customers…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  {["Customer", "Email", "Phone", "Actions"].map((h) => (
                    <th
                      key={h}
                      className="px-4 py-3 text-xs text-muted-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows
                  .filter((r) =>
                    [r.name, r.email, r.phone].some((v) =>
                      v?.toLowerCase().includes(search.toLowerCase()),
                    ),
                  )
                  .map((r) => (
                    <tr key={r.id} className="border-t border-border">
                      <td className="p-4 font-medium">{r.name}</td>
                      <td>{r.email ?? "—"}</td>
                      <td>{r.phone ?? "—"}</td>
                      <td>
                        <div className="flex gap-3">
                          {canManage && (
                            <>
                              <button
                                className="cursor-pointer text-primary"
                                onClick={() => open(r)}
                              >
                                Edit
                              </button>
                              <button
                                className="cursor-pointer text-primary"
                                onClick={() => setSelected(r.id)}
                              >
                                Manage access
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {!rows.length && (
              <p className="p-4 text-muted-foreground">
                No customers on this page.
              </p>
            )}
          </div>
        )}
        <div className="flex justify-end items-center gap-2 p-4">
          <Button
            disabled={page === 1 || query.isFetching}
            onClick={() => {
              setPage((p) => p - 1);
              setSelected(null);
            }}
          >
            Previous
          </Button>
          <span className="text-xs">Page {page}</span>
          <Button
            disabled={rows.length < 50 || query.isFetching}
            onClick={() => {
              setPage((p) => p + 1);
              setSelected(null);
            }}
          >
            Next
          </Button>
        </div>
      </section>
      {selected && canManage && rows.some((r) => r.id === selected) && (
        <>
          <div className="flex justify-between items-center">
            <h2 className="font-medium">
              {rows.find((r) => r.id === selected)?.name} — Portal access
            </h2>
            <Button onClick={() => setSelected(null)}>Close</Button>
          </div>
          <CustomerAccess key={selected} id={selected} />
        </>
      )}
    </div>
  );
}
