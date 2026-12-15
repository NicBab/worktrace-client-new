"use client";
import { useState, useRef, useEffect } from "react";
import { Users, Globe, Plus, Search, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useCustomersQuery } from "@/store/api/customersApi";
import { authApi } from "@/store/api/authApi";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";
import { employeeError } from "@/features/employees/employee.utils";
import { CustomerAccess } from "./CustomerAccess";
import { CustomerFormDialog } from "./CustomerFormDialog";
import { customerTypes, customerStatuses, label } from "../customer.config";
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
    [status, setStatus] = useState(""),
    [customerTypeName, setType] = useState("");
  const accessDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && accessDialog.current && !accessDialog.current.open) accessDialog.current.showModal();
  }, [selected]);
  const query = useCustomersQuery({
    organizationId,
    page,
    search: search || undefined,
    status: status || undefined,
    customerTypeName: customerTypeName || undefined,
  });
  const session = authApi.endpoints.currentUser.useQuery("office");
  const role = session.currentData?.memberships.find(
    (m) => m.organizationId === organizationId,
  )?.role;
  const canManage =
    role !== undefined && ["OWNER", "ADMIN", "MANAGER"].includes(role);
  const rows = query.currentData?.customers ?? [];
  function open(row?: Customer) {
    setEditId(row?.id);
    setEditing(true);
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
            : "Your commercial source of truth for every company receiving service."
        }
        icon={
          portal ? <Globe className="size-4" /> : <Users className="size-4" />
        }
        actions={
          canManage && !portal ? (
            <Button onClick={() => open()}>
              <Plus className="size-4 mr-1" />
              New Customer
            </Button>
          ) : undefined
        }
      />
      {editing && (
        <CustomerFormDialog
          organizationId={organizationId}
          customer={rows.find((r) => r.id === editId)}
          close={() => setEditing(false)}
        />
      )}
      <section className="wt-surface">
        <header className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              aria-label="Search customers"
              placeholder="Search customers…"
              className={compactField + " w-full !pl-9"}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
                setSelected(null);
              }}
            />
          </div>
          <select
            aria-label="Status"
            className={compactField + " sm:w-40 cursor-pointer"}
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
              setSelected(null);
            }}
          >
            <option value="">All statuses</option>
            {customerStatuses.map((v) => (
              <option key={v} value={v}>
                {label(v)}
              </option>
            ))}
          </select>
          <select
            aria-label="Type"
            className={compactField + " sm:w-44 cursor-pointer"}
            value={customerTypeName}
            onChange={(e) => {
              setType(e.target.value);
              setPage(1);
              setSelected(null);
            }}
          >
            <option value="">All types</option>
            {customerTypes.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </header>
        {query.isError ? (
          <p role="alert" className="p-4">
            {employeeError(query.error)}
          </p>
        ) : !query.currentData ? (
          <p className="p-4">Loading customers…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] lg:min-w-[850px] text-left text-sm">
              <thead>
                <tr>
                  {[
                    "Customer",
                    "Type",
                    "Email",
                    "Location",
                    "Status",
                    "Updated",
                    "Actions",
                  ].map((h) => (
                    <th
                      key={h}
                      className={`px-3 py-3 text-xs text-muted-foreground ${h === "Type" ? "hidden md:table-cell" : ["Location", "Updated"].includes(h) ? "hidden lg:table-cell" : ""}`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-border">
                    <td className="px-3 py-4 font-medium break-words">
                      {r.name}
                    </td>
                    <td className="hidden px-3 md:table-cell">
                      {r.customerTypeName}
                    </td>
                    <td className="px-3 break-all">
                      {r.email ?? "—"}
                      <p className="text-xs text-muted-foreground">{r.phone}</p>
                    </td>
                    <td className="hidden px-3 lg:table-cell">
                      {[r.city, r.stateRegion].filter(Boolean).join(", ") ||
                        "—"}
                    </td>
                    <td className="px-3 whitespace-nowrap">
                      <span className="rounded-full bg-muted px-2 py-1 text-xs">
                        {label(r.status ?? "active")}
                      </span>
                    </td>
                    <td className="hidden px-3 text-xs lg:table-cell">
                      {new Date(r.updatedAt).toLocaleDateString()}
                    </td>
                    <td>
                      <div className="flex flex-col items-start gap-2 px-3 py-2 sm:flex-row sm:gap-3">
                        {canManage && (
                          <>
                            <button
                              className="cursor-pointer whitespace-nowrap text-primary"
                              onClick={() => open(r)}
                            >
                              Edit
                            </button>
                            <button
                              className="cursor-pointer whitespace-nowrap text-primary"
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
              <div className="py-12 text-center">
                <Users className="mx-auto mb-4 size-8 text-muted-foreground" />
                <p>No customers found</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Try adjusting your filters or create a new customer.
                </p>
                {canManage && !portal && (
                  <Button className="mt-4" onClick={() => open()}>
                    New Customer
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
        <div className="flex items-center justify-end gap-3 p-4 text-sm">
          <button type="button" aria-label="Previous page" title="Previous page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            disabled={page === 1 || query.isFetching}
            onClick={() => { setPage((p) => p - 1); setSelected(null); }}>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-muted-foreground">Page {page}</span>
          <button type="button" aria-label="Next page" title="Next page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            disabled={rows.length < 50 || query.isFetching}
            onClick={() => { setPage((p) => p + 1); setSelected(null); }}>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
      {selected && canManage && rows.some((r) => r.id === selected) && (
        <dialog ref={accessDialog} onClose={() => setSelected(null)} aria-labelledby="customer-access-title" className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/60">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id="customer-access-title" className="text-lg font-semibold">Manage access</h2>
              <p className="mt-1 text-sm text-muted-foreground">{rows.find((r) => r.id === selected)?.name} — Portal access</p>
            </div>
            <button type="button" aria-label="Close" onClick={() => accessDialog.current?.close()} className="rounded-md p-1 hover:bg-accent"><X className="size-4" /></button>
          </div>
          <CustomerAccess key={selected} id={selected} />
        </dialog>
      )}
    </div>
  );
}




// "use client";
// import { useState } from "react";
// import { Users, Globe, Plus, Search, ChevronLeft, ChevronRight } from "lucide-react";
// import { useAppSelector } from "@/store/hooks";
// import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
// import { useCustomersQuery } from "@/store/api/customersApi";
// import { authApi } from "@/store/api/authApi";
// import { PageHeader } from "@/components/ui/PageHeader";
// import { Button } from "@/components/ui/Button";
// import { compactField } from "@/components/ui/WorkspaceTable";
// import { employeeError } from "@/features/employees/employee.utils";
// import { CustomerAccess } from "./CustomerAccess";
// import { CustomerFormDialog } from "./CustomerFormDialog";
// import { customerTypes, customerStatuses, label } from "../customer.config";
// import type { Customer } from "../customer.types";
// export function CustomersView({ portal = false }: { portal?: boolean }) {
//   const id = useAppSelector(selectActiveOrganizationId);
//   return id ? (
//     <Workspace key={id} organizationId={id} portal={portal} />
//   ) : (
//     <p>Select an organization.</p>
//   );
// }
// function Workspace({
//   organizationId,
//   portal,
// }: {
//   organizationId: string;
//   portal: boolean;
// }) {
//   const [page, setPage] = useState(1),
//     [search, setSearch] = useState(""),
//     [selected, setSelected] = useState<string | null>(null),
//     [editing, setEditing] = useState(false),
//     [editId, setEditId] = useState<string | undefined>(),
//     [status, setStatus] = useState(""),
//     [customerTypeName, setType] = useState("");
//   const query = useCustomersQuery({
//     organizationId,
//     page,
//     search: search || undefined,
//     status: status || undefined,
//     customerTypeName: customerTypeName || undefined,
//   });
//   const session = authApi.endpoints.currentUser.useQuery("office");
//   const role = session.currentData?.memberships.find(
//     (m) => m.organizationId === organizationId,
//   )?.role;
//   const canManage =
//     role !== undefined && ["OWNER", "ADMIN", "MANAGER"].includes(role);
//   const rows = query.currentData?.customers ?? [];
//   function open(row?: Customer) {
//     setEditId(row?.id);
//     setEditing(true);
//   }
//   return (
//     <div className="space-y-6 wt-animate-in">
//       <PageHeader
//         breadcrumbs={[
//           portal ? "Portal" : "Main",
//           portal ? "Customer Portal" : "Customers",
//         ]}
//         title={portal ? "Customer Portal" : "Customers"}
//         description={
//           portal
//             ? "Manage customer access and invitations."
//             : "Your commercial source of truth for every company receiving service."
//         }
//         icon={
//           portal ? <Globe className="size-4" /> : <Users className="size-4" />
//         }
//         actions={
//           canManage && !portal ? (
//             <Button onClick={() => open()}>
//               <Plus className="size-4 mr-1" />
//               New Customer
//             </Button>
//           ) : undefined
//         }
//       />
//       {editing && (
//         <CustomerFormDialog
//           organizationId={organizationId}
//           customer={rows.find((r) => r.id === editId)}
//           close={() => setEditing(false)}
//         />
//       )}
//       <section className="wt-surface">
//         <header className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
//             <input
//               aria-label="Search customers"
//               placeholder="Search customers…"
//               className={compactField + " w-full !pl-9"}
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(1);
//                 setSelected(null);
//               }}
//             />
//           </div>
//           <select
//             aria-label="Status"
//             className={compactField + " sm:w-40 cursor-pointer"}
//             value={status}
//             onChange={(e) => {
//               setStatus(e.target.value);
//               setPage(1);
//               setSelected(null);
//             }}
//           >
//             <option value="">All statuses</option>
//             {customerStatuses.map((v) => (
//               <option key={v} value={v}>
//                 {label(v)}
//               </option>
//             ))}
//           </select>
//           <select
//             aria-label="Type"
//             className={compactField + " sm:w-44 cursor-pointer"}
//             value={customerTypeName}
//             onChange={(e) => {
//               setType(e.target.value);
//               setPage(1);
//               setSelected(null);
//             }}
//           >
//             <option value="">All types</option>
//             {customerTypes.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </header>
//         {query.isError ? (
//           <p role="alert" className="p-4">
//             {employeeError(query.error)}
//           </p>
//         ) : !query.currentData ? (
//           <p className="p-4">Loading customers…</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[620px] lg:min-w-[850px] text-left text-sm">
//               <thead>
//                 <tr>
//                   {[
//                     "Customer",
//                     "Type",
//                     "Email",
//                     "Location",
//                     "Status",
//                     "Updated",
//                     "Actions",
//                   ].map((h) => (
//                     <th
//                       key={h}
//                       className={`px-3 py-3 text-xs text-muted-foreground ${h === "Type" ? "hidden md:table-cell" : ["Location", "Updated"].includes(h) ? "hidden lg:table-cell" : ""}`}
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {rows.map((r) => (
//                   <tr key={r.id} className="border-t border-border">
//                     <td className="px-3 py-4 font-medium break-words">
//                       {r.name}
//                     </td>
//                     <td className="hidden px-3 md:table-cell">
//                       {r.customerTypeName}
//                     </td>
//                     <td className="px-3 break-all">
//                       {r.email ?? "—"}
//                       <p className="text-xs text-muted-foreground">{r.phone}</p>
//                     </td>
//                     <td className="hidden px-3 lg:table-cell">
//                       {[r.city, r.stateRegion].filter(Boolean).join(", ") ||
//                         "—"}
//                     </td>
//                     <td className="px-3 whitespace-nowrap">
//                       <span className="rounded-full bg-muted px-2 py-1 text-xs">
//                         {label(r.status ?? "active")}
//                       </span>
//                     </td>
//                     <td className="hidden px-3 text-xs lg:table-cell">
//                       {new Date(r.updatedAt).toLocaleDateString()}
//                     </td>
//                     <td>
//                       <div className="flex flex-col items-start gap-2 px-3 py-2 sm:flex-row sm:gap-3">
//                         {canManage && (
//                           <>
//                             <button
//                               className="cursor-pointer whitespace-nowrap text-primary"
//                               onClick={() => open(r)}
//                             >
//                               Edit
//                             </button>
//                             <button
//                               className="cursor-pointer whitespace-nowrap text-primary"
//                               onClick={() => setSelected(r.id)}
//                             >
//                               Manage access
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {!rows.length && (
//               <div className="py-12 text-center">
//                 <Users className="mx-auto mb-4 size-8 text-muted-foreground" />
//                 <p>No customers found</p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Try adjusting your filters or create a new customer.
//                 </p>
//                 {canManage && !portal && (
//                   <Button className="mt-4" onClick={() => open()}>
//                     New Customer
//                   </Button>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//         <div className="flex items-center justify-end gap-3 p-4 text-sm">
//           <button type="button" aria-label="Previous page" title="Previous page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
//             disabled={page === 1 || query.isFetching}
//             onClick={() => { setPage((p) => p - 1); setSelected(null); }}>
//             <ChevronLeft className="h-4 w-4" aria-hidden="true" />
//           </button>
//           <span className="text-muted-foreground">Page {page}</span>
//           <button type="button" aria-label="Next page" title="Next page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
//             disabled={rows.length < 50 || query.isFetching}
//             onClick={() => { setPage((p) => p + 1); setSelected(null); }}>
//             <ChevronRight className="h-4 w-4" aria-hidden="true" />
//           </button>
//         </div>
//       </section>
//       {selected && canManage && rows.some((r) => r.id === selected) && (
//         <>
//           <div className="flex justify-between items-center">
//             <h2 className="font-medium">
//               {rows.find((r) => r.id === selected)?.name} — Portal access
//             </h2>
//             <Button onClick={() => setSelected(null)}>Close</Button>
//           </div>
//           <CustomerAccess key={selected} id={selected} />
//         </>
//       )}
//     </div>
//   );
// }



// "use client";
// import { useState } from "react";
// import { Users, Globe, Plus, Search } from "lucide-react";
// import { useAppSelector } from "@/store/hooks";
// import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
// import { useCustomersQuery } from "@/store/api/customersApi";
// import { authApi } from "@/store/api/authApi";
// import { PageHeader } from "@/components/ui/PageHeader";
// import { Button } from "@/components/ui/Button";
// import { compactField } from "@/components/ui/WorkspaceTable";
// import { employeeError } from "@/features/employees/employee.utils";
// import { CustomerAccess } from "./CustomerAccess";
// import { CustomerFormDialog } from "./CustomerFormDialog";
// import { customerTypes, customerStatuses, label } from "../customer.config";
// import type { Customer } from "../customer.types";
// export function CustomersView({ portal = false }: { portal?: boolean }) {
//   const id = useAppSelector(selectActiveOrganizationId);
//   return id ? (
//     <Workspace key={id} organizationId={id} portal={portal} />
//   ) : (
//     <p>Select an organization.</p>
//   );
// }
// function Workspace({
//   organizationId,
//   portal,
// }: {
//   organizationId: string;
//   portal: boolean;
// }) {
//   const [page, setPage] = useState(1),
//     [search, setSearch] = useState(""),
//     [selected, setSelected] = useState<string | null>(null),
//     [editing, setEditing] = useState(false),
//     [editId, setEditId] = useState<string | undefined>(),
//     [status, setStatus] = useState(""),
//     [customerTypeName, setType] = useState("");
//   const query = useCustomersQuery({
//     organizationId,
//     page,
//     search: search || undefined,
//     status: status || undefined,
//     customerTypeName: customerTypeName || undefined,
//   });
//   const session = authApi.endpoints.currentUser.useQuery("office");
//   const role = session.currentData?.memberships.find(
//     (m) => m.organizationId === organizationId,
//   )?.role;
//   const canManage =
//     role !== undefined && ["OWNER", "ADMIN", "MANAGER"].includes(role);
//   const rows = query.currentData?.customers ?? [];
//   function open(row?: Customer) {
//     setEditId(row?.id);
//     setEditing(true);
//   }
//   return (
//     <div className="space-y-6 wt-animate-in">
//       <PageHeader
//         breadcrumbs={[
//           portal ? "Portal" : "Main",
//           portal ? "Customer Portal" : "Customers",
//         ]}
//         title={portal ? "Customer Portal" : "Customers"}
//         description={
//           portal
//             ? "Manage customer access and invitations."
//             : "Your commercial source of truth for every company receiving service."
//         }
//         icon={
//           portal ? <Globe className="size-4" /> : <Users className="size-4" />
//         }
//         actions={
//           canManage && !portal ? (
//             <Button onClick={() => open()}>
//               <Plus className="size-4 mr-1" />
//               New Customer
//             </Button>
//           ) : undefined
//         }
//       />
//       {editing && (
//         <CustomerFormDialog
//           organizationId={organizationId}
//           customer={rows.find((r) => r.id === editId)}
//           close={() => setEditing(false)}
//         />
//       )}
//       <section className="wt-surface">
//         <header className="flex flex-col sm:flex-row gap-2 p-3 border-b border-border">
//           <div className="relative flex-1">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
//             <input
//               aria-label="Search customers"
//               placeholder="Search customers…"
//               className={compactField + " w-full !pl-9"}
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(1);
//                 setSelected(null);
//               }}
//             />
//           </div>
//           <select
//             aria-label="Status"
//             className={compactField + " sm:w-40 cursor-pointer"}
//             value={status}
//             onChange={(e) => {
//               setStatus(e.target.value);
//               setPage(1);
//               setSelected(null);
//             }}
//           >
//             <option value="">All statuses</option>
//             {customerStatuses.map((v) => (
//               <option key={v} value={v}>
//                 {label(v)}
//               </option>
//             ))}
//           </select>
//           <select
//             aria-label="Type"
//             className={compactField + " sm:w-44 cursor-pointer"}
//             value={customerTypeName}
//             onChange={(e) => {
//               setType(e.target.value);
//               setPage(1);
//               setSelected(null);
//             }}
//           >
//             <option value="">All types</option>
//             {customerTypes.map((v) => (
//               <option key={v}>{v}</option>
//             ))}
//           </select>
//         </header>
//         {query.isError ? (
//           <p role="alert" className="p-4">
//             {employeeError(query.error)}
//           </p>
//         ) : !query.currentData ? (
//           <p className="p-4">Loading customers…</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full min-w-[620px] lg:min-w-[850px] text-left text-sm">
//               <thead>
//                 <tr>
//                   {[
//                     "Customer",
//                     "Type",
//                     "Email",
//                     "Location",
//                     "Status",
//                     "Updated",
//                     "Actions",
//                   ].map((h) => (
//                     <th
//                       key={h}
//                       className={`px-3 py-3 text-xs text-muted-foreground ${h === "Type" ? "hidden md:table-cell" : ["Location", "Updated"].includes(h) ? "hidden lg:table-cell" : ""}`}
//                     >
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {rows.map((r) => (
//                   <tr key={r.id} className="border-t border-border">
//                     <td className="px-3 py-4 font-medium break-words">
//                       {r.name}
//                     </td>
//                     <td className="hidden px-3 md:table-cell">
//                       {r.customerTypeName}
//                     </td>
//                     <td className="px-3 break-all">
//                       {r.email ?? "—"}
//                       <p className="text-xs text-muted-foreground">{r.phone}</p>
//                     </td>
//                     <td className="hidden px-3 lg:table-cell">
//                       {[r.city, r.stateRegion].filter(Boolean).join(", ") ||
//                         "—"}
//                     </td>
//                     <td className="px-3 whitespace-nowrap">
//                       <span className="rounded-full bg-muted px-2 py-1 text-xs">
//                         {label(r.status ?? "active")}
//                       </span>
//                     </td>
//                     <td className="hidden px-3 text-xs lg:table-cell">
//                       {new Date(r.updatedAt).toLocaleDateString()}
//                     </td>
//                     <td>
//                       <div className="flex flex-col items-start gap-2 px-3 py-2 sm:flex-row sm:gap-3">
//                         {canManage && (
//                           <>
//                             <button
//                               className="cursor-pointer whitespace-nowrap text-primary"
//                               onClick={() => open(r)}
//                             >
//                               Edit
//                             </button>
//                             <button
//                               className="cursor-pointer whitespace-nowrap text-primary"
//                               onClick={() => setSelected(r.id)}
//                             >
//                               Manage access
//                             </button>
//                           </>
//                         )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {!rows.length && (
//               <div className="py-12 text-center">
//                 <Users className="mx-auto mb-4 size-8 text-muted-foreground" />
//                 <p>No customers found</p>
//                 <p className="text-xs text-muted-foreground mt-1">
//                   Try adjusting your filters or create a new customer.
//                 </p>
//                 {canManage && !portal && (
//                   <Button className="mt-4" onClick={() => open()}>
//                     New Customer
//                   </Button>
//                 )}
//               </div>
//             )}
//           </div>
//         )}
//         <div className="flex justify-end items-center gap-2 p-4">
//           <Button
//             disabled={page === 1 || query.isFetching}
//             onClick={() => {
//               setPage((p) => p - 1);
//               setSelected(null);
//             }}
//           >
//             Previous
//           </Button>
//           <span className="text-xs">Page {page}</span>
//           <Button
//             disabled={rows.length < 50 || query.isFetching}
//             onClick={() => {
//               setPage((p) => p + 1);
//               setSelected(null);
//             }}
//           >
//             Next
//           </Button>
//         </div>
//       </section>
//       {selected && canManage && rows.some((r) => r.id === selected) && (
//         <>
//           <div className="flex justify-between items-center">
//             <h2 className="font-medium">
//               {rows.find((r) => r.id === selected)?.name} — Portal access
//             </h2>
//             <Button onClick={() => setSelected(null)}>Close</Button>
//           </div>
//           <CustomerAccess key={selected} id={selected} />
//         </>
//       )}
//     </div>
//   );
// }
