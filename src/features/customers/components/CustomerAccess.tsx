"use client";
import { AssignmentEditor } from "@/features/locations/LocationControls";
import { useAppSelector } from "@/store/hooks";
import { useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  compactField,
  StatusBadge,
  RoleBadge,
  UserAvatar,
} from "@/components/ui/WorkspaceTable";
import { employeeError } from "@/features/employees/employee.utils";
import {
  useCustomerInvitesQuery,
  useInviteCustomerMutation,
  useManageCustomerInviteMutation,
  useCustomerMembersQuery,
  useUpdateCustomerMemberMutation,
} from "@/store/api/customersApi";
import type { CustomerRole } from "../customer.types";
export function CustomerAccess({ id }: { id: string }) {
  const organizationId = useAppSelector(s=>s.workspace.activeOrganizationId);
  const [page, setPage] = useState(1),
    [email, setEmail] = useState(""),
    [role, setRole] = useState<CustomerRole>("VIEWER"),
    [error, setError] = useState(""),
    [notice, setNotice] = useState("");
  const members = useCustomerMembersQuery(id),
    invites = useCustomerInvitesQuery({ id, page });
  const [invite, creating] = useInviteCustomerMutation(),
    [manage, managing] = useManageCustomerInviteMutation(),
    [update, updating] = useUpdateCustomerMemberMutation();
  const roles = members.currentData?.allowedRoles ?? [];
  async function run(action: () => Promise<unknown>, message: string) {
    setError("");
    setNotice("");
    try {
      await action();
      setNotice(message);
    } catch (e) {
      setError(employeeError(e));
    }
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    await run(async () => {
      await invite({ id, email, role }).unwrap();
      setEmail("");
      setPage(1);
    }, "Invitation sent.");
  }
  const busy = creating.isLoading || managing.isLoading || updating.isLoading;
  return (
    <div className="space-y-4">
      {error && (
        <p role="alert" className="text-destructive text-sm">
          {error}
        </p>
      )}
      {notice && (
        <p role="status" className="text-sm">
          {notice}
        </p>
      )}
      <section className="wt-surface p-4 space-y-3">
        <h2 className="text-sm font-medium">Customer invitations</h2>
        {roles.length > 0 && (
          <form onSubmit={submit} className="flex flex-wrap gap-2">
            <input
              aria-label="Email"
              required
              type="email"
              placeholder="Email address"
              className={compactField}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <select
              aria-label="Role"
              className={compactField}
              value={role}
              onChange={(e) => {
                const r = roles.find((r) => r === e.target.value);
                if (r) setRole(r);
              }}
            >
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <Button disabled={busy || !roles.includes(role)} type="submit">
              Invite customer
            </Button>
          </form>
        )}
        {invites.isError ? (
          <p role="alert">{employeeError(invites.error)}</p>
        ) : !invites.currentData ? (
          <p>Loading invitations…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  {["Email", "Role", "Status", "Expires", "Actions"].map(
                    (h) => (
                      <th key={h} className="whitespace-nowrap px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {invites.currentData.invitations.map((i) => (
                  <tr key={i.id} className="border-b border-border/50 last:border-b-0">
                    <td className="px-4 py-3 align-middle">{i.email}</td>
                    <td className="px-4 py-3 align-middle">
                      <RoleBadge role={i.role} />
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <StatusBadge status={i.status} />
                    </td>
                    <td className="px-4 py-3 align-middle">{new Date(i.expiresAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 align-middle">
                      {i.canManage &&
                        ["PENDING", "EXPIRED"].includes(i.status) && (
                          <div className="flex gap-3">
                            {(["resend", "revoke"] as const).map((action) => (
                              <button
                                key={action}
                                disabled={busy}
                                className="cursor-pointer disabled:cursor-not-allowed text-primary"
                                onClick={() => {
                                  if (window.confirm(`${action} invitation?`))
                                    void run(
                                      () =>
                                        manage({
                                          id,
                                          inviteId: i.id,
                                          action,
                                        }).unwrap(),
                                      "Invitation updated.",
                                    );
                                }}
                              >
                                {action}
                              </button>
                            ))}
                          </div>
                        )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!invites.currentData.invitations.length && (
              <p className="p-3 text-muted-foreground">No invitations.</p>
            )}
          </div>
        )}
        <div className="flex items-center justify-end gap-3 text-sm">
          <button type="button" aria-label="Previous page" title="Previous page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            disabled={page === 1 || invites.isFetching}
            onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-muted-foreground">Page {page}</span>
          <button type="button" aria-label="Next page" title="Next page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            disabled={(invites.currentData?.invitations.length ?? 0) < 50 || invites.isFetching}
            onClick={() => setPage((p) => p + 1)}>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
      <section className="wt-surface p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-medium">Portal members</h2>
          <button type="button" onClick={() => void members.refetch()}
            disabled={members.isFetching}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
            <RefreshCw className={`h-3.5 w-3.5 ${members.isFetching ? "animate-spin" : ""}`} aria-hidden="true" />
            Refresh
          </button>
        </div>
        {members.isError ? (
          <p role="alert">{employeeError(members.error)}</p>
        ) : !members.currentData ? (
          <p>Loading members…</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr>
                  {["Member", "Role", "Status", "Actions"].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-2.5 text-left text-xs font-medium text-muted-foreground">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {members.currentData.members.map((m) => (
                  <tr key={m.id} className="border-b border-border/50 last:border-b-0">
                    <td className="px-4 py-3 align-middle">
                      <div className="flex items-center gap-3">
                        <UserAvatar firstName={m.user.firstName} lastName={m.user.lastName} email={m.user.email} />
                        <div><div className="font-medium">{m.user.firstName} {m.user.lastName}</div><div className="text-xs text-muted-foreground">{m.user.email}</div></div>
                      </div>
                    </td>
                    <td className="px-4 py-3 align-middle">
                      {m.canManage ? (
                        <select
                          aria-label="Member role"
                          className={compactField}
                          disabled={busy}
                          value={m.role}
                          onChange={(e) => {
                            const role = roles.find(
                              (r) => r === e.target.value,
                            );
                            if (role)
                              void run(
                                () =>
                                  update({
                                    id,
                                    memberId: m.id,
                                    change: { role },
                                  }).unwrap(),
                                "Role updated.",
                              );
                          }}
                        >
                          {roles.map((r) => (
                            <option key={r}>{r}</option>
                          ))}
                        </select>
                      ) : (
                        <RoleBadge role={m.role} />
                      )}
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <StatusBadge status={m.status} />
                    </td>
                    <td className="px-4 py-3 align-middle">
                      <div className="grid min-w-[290px] grid-cols-[1fr_auto_1fr] items-center gap-3">
                      <span aria-hidden="true" />
                      {m.canManage && organizationId && <AssignmentEditor path={`/customers/${organizationId}/${id}/members/${m.id}/locations`} />}
                      {m.canManage && (
                        <div className="col-start-3 flex justify-end gap-3 whitespace-nowrap">
                          {(
                            [
                              m.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
                              "REMOVED",
                            ] as const
                          ).map((status) => (
                            <button
                              key={status}
                              className={`cursor-pointer disabled:cursor-not-allowed ${status === "REMOVED" ? "text-destructive" : "text-muted-foreground hover:text-foreground"}`}
                              disabled={busy}
                              onClick={() => {
                                if (
                                  window.confirm(`Change access to ${status}?`)
                                )
                                  void run(
                                    () =>
                                      update({
                                        id,
                                        memberId: m.id,
                                        change: { status },
                                      }).unwrap(),
                                    "Access updated.",
                                  );
                              }}
                            >
                              {status === "ACTIVE"
                                ? "Reactivate"
                                : status === "SUSPENDED"
                                  ? "Suspend"
                                  : "Remove"}
                            </button>
                          ))}
                        </div>
                      )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!members.currentData.members.length && (
              <p className="p-3 text-muted-foreground">No portal members.</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}




// "use client";
// import { AssignmentEditor } from "@/features/locations/LocationControls";
// import { useAppSelector } from "@/store/hooks";
// import { useState, type FormEvent } from "react";
// import { ChevronLeft, ChevronRight, RefreshCw } from "lucide-react";
// import { Button } from "@/components/ui/Button";
// import {
//   compactField,
//   StatusBadge,
//   RoleBadge,
// } from "@/components/ui/WorkspaceTable";
// import { employeeError } from "@/features/employees/employee.utils";
// import {
//   useCustomerInvitesQuery,
//   useInviteCustomerMutation,
//   useManageCustomerInviteMutation,
//   useCustomerMembersQuery,
//   useUpdateCustomerMemberMutation,
// } from "@/store/api/customersApi";
// import type { CustomerRole } from "../customer.types";
// export function CustomerAccess({ id }: { id: string }) {
//   const organizationId = useAppSelector(s=>s.workspace.activeOrganizationId);
//   const [page, setPage] = useState(1),
//     [email, setEmail] = useState(""),
//     [role, setRole] = useState<CustomerRole>("VIEWER"),
//     [error, setError] = useState(""),
//     [notice, setNotice] = useState("");
//   const members = useCustomerMembersQuery(id),
//     invites = useCustomerInvitesQuery({ id, page });
//   const [invite, creating] = useInviteCustomerMutation(),
//     [manage, managing] = useManageCustomerInviteMutation(),
//     [update, updating] = useUpdateCustomerMemberMutation();
//   const roles = members.currentData?.allowedRoles ?? [];
//   async function run(action: () => Promise<unknown>, message: string) {
//     setError("");
//     setNotice("");
//     try {
//       await action();
//       setNotice(message);
//     } catch (e) {
//       setError(employeeError(e));
//     }
//   }
//   async function submit(e: FormEvent) {
//     e.preventDefault();
//     await run(async () => {
//       await invite({ id, email, role }).unwrap();
//       setEmail("");
//       setPage(1);
//     }, "Invitation sent.");
//   }
//   const busy = creating.isLoading || managing.isLoading || updating.isLoading;
//   return (
//     <div className="space-y-4">
//       {error && (
//         <p role="alert" className="text-destructive text-sm">
//           {error}
//         </p>
//       )}
//       {notice && (
//         <p role="status" className="text-sm">
//           {notice}
//         </p>
//       )}
//       <section className="wt-surface p-4 space-y-3">
//         <h2 className="text-sm font-medium">Customer invitations</h2>
//         {roles.length > 0 && (
//           <form onSubmit={submit} className="flex flex-wrap gap-2">
//             <input
//               aria-label="Email"
//               required
//               type="email"
//               placeholder="Email address"
//               className={compactField}
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
//             <select
//               aria-label="Role"
//               className={compactField}
//               value={role}
//               onChange={(e) => {
//                 const r = roles.find((r) => r === e.target.value);
//                 if (r) setRole(r);
//               }}
//             >
//               {roles.map((r) => (
//                 <option key={r}>{r}</option>
//               ))}
//             </select>
//             <Button disabled={busy || !roles.includes(role)} type="submit">
//               Invite customer
//             </Button>
//           </form>
//         )}
//         {invites.isError ? (
//           <p role="alert">{employeeError(invites.error)}</p>
//         ) : !invites.currentData ? (
//           <p>Loading invitations…</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead>
//                 <tr>
//                   {["Email", "Role", "Status", "Expires", "Actions"].map(
//                     (h) => (
//                       <th key={h} className="p-2 text-xs text-muted-foreground">
//                         {h}
//                       </th>
//                     ),
//                   )}
//                 </tr>
//               </thead>
//               <tbody>
//                 {invites.currentData.invitations.map((i) => (
//                   <tr key={i.id} className="border-t border-border">
//                     <td className="p-2">{i.email}</td>
//                     <td>
//                       <RoleBadge role={i.role} />
//                     </td>
//                     <td>
//                       <StatusBadge status={i.status} />
//                     </td>
//                     <td>{new Date(i.expiresAt).toLocaleDateString()}</td>
//                     <td>
//                       {i.canManage &&
//                         ["PENDING", "EXPIRED"].includes(i.status) && (
//                           <div className="flex gap-3">
//                             {(["resend", "revoke"] as const).map((action) => (
//                               <button
//                                 key={action}
//                                 disabled={busy}
//                                 className="cursor-pointer disabled:cursor-not-allowed text-primary"
//                                 onClick={() => {
//                                   if (window.confirm(`${action} invitation?`))
//                                     void run(
//                                       () =>
//                                         manage({
//                                           id,
//                                           inviteId: i.id,
//                                           action,
//                                         }).unwrap(),
//                                       "Invitation updated.",
//                                     );
//                                 }}
//                               >
//                                 {action}
//                               </button>
//                             ))}
//                           </div>
//                         )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {!invites.currentData.invitations.length && (
//               <p className="p-3 text-muted-foreground">No invitations.</p>
//             )}
//           </div>
//         )}
//         <div className="flex items-center justify-end gap-3 text-sm">
//           <button type="button" aria-label="Previous page" title="Previous page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
//             disabled={page === 1 || invites.isFetching}
//             onClick={() => setPage((p) => p - 1)}>
//             <ChevronLeft className="h-4 w-4" aria-hidden="true" />
//           </button>
//           <span className="text-muted-foreground">Page {page}</span>
//           <button type="button" aria-label="Next page" title="Next page"
//             className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:text-foreground disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
//             disabled={(invites.currentData?.invitations.length ?? 0) < 50 || invites.isFetching}
//             onClick={() => setPage((p) => p + 1)}>
//             <ChevronRight className="h-4 w-4" aria-hidden="true" />
//           </button>
//         </div>
//       </section>
//       <section className="wt-surface p-4 space-y-3">
//         <div className="flex items-center justify-between">
//           <h2 className="text-sm font-medium">Portal members</h2>
//           <button type="button" onClick={() => void members.refetch()}
//             disabled={members.isFetching}
//             className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
//             <RefreshCw className={`h-3.5 w-3.5 ${members.isFetching ? "animate-spin" : ""}`} aria-hidden="true" />
//             Refresh
//           </button>
//         </div>
//         {members.isError ? (
//           <p role="alert">{employeeError(members.error)}</p>
//         ) : !members.currentData ? (
//           <p>Loading members…</p>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="w-full text-left text-sm">
//               <thead>
//                 <tr>
//                   {["Member", "Role", "Status", "Actions"].map((h) => (
//                     <th key={h} className="p-2 text-xs text-muted-foreground">
//                       {h}
//                     </th>
//                   ))}
//                 </tr>
//               </thead>
//               <tbody>
//                 {members.currentData.members.map((m) => (
//                   <tr key={m.id} className="border-t border-border">
//                     <td className="p-2">
//                       {m.user.firstName} {m.user.lastName}
//                       <div className="text-xs text-muted-foreground">
//                         {m.user.email}
//                       </div>
//                     </td>
//                     <td>
//                       {m.canManage ? (
//                         <select
//                           aria-label="Member role"
//                           className={compactField}
//                           disabled={busy}
//                           value={m.role}
//                           onChange={(e) => {
//                             const role = roles.find(
//                               (r) => r === e.target.value,
//                             );
//                             if (role)
//                               void run(
//                                 () =>
//                                   update({
//                                     id,
//                                     memberId: m.id,
//                                     change: { role },
//                                   }).unwrap(),
//                                 "Role updated.",
//                               );
//                           }}
//                         >
//                           {roles.map((r) => (
//                             <option key={r}>{r}</option>
//                           ))}
//                         </select>
//                       ) : (
//                         <RoleBadge role={m.role} />
//                       )}
//                     </td>
//                     <td>
//                       <StatusBadge status={m.status} />
//                     </td>
//                     <td className="p-2">
//                       <div className="grid min-w-[290px] grid-cols-[1fr_auto_1fr] items-center gap-3">
//                       <span aria-hidden="true" />
//                       {m.canManage && organizationId && <AssignmentEditor path={`/customers/${organizationId}/${id}/members/${m.id}/locations`} />}
//                       {m.canManage && (
//                         <div className="col-start-3 flex justify-end gap-3 whitespace-nowrap">
//                           {(
//                             [
//                               m.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
//                               "REMOVED",
//                             ] as const
//                           ).map((status) => (
//                             <button
//                               key={status}
//                               className={`cursor-pointer disabled:cursor-not-allowed ${status === "REMOVED" ? "text-destructive" : "text-muted-foreground hover:text-foreground"}`}
//                               disabled={busy}
//                               onClick={() => {
//                                 if (
//                                   window.confirm(`Change access to ${status}?`)
//                                 )
//                                   void run(
//                                     () =>
//                                       update({
//                                         id,
//                                         memberId: m.id,
//                                         change: { status },
//                                       }).unwrap(),
//                                     "Access updated.",
//                                   );
//                               }}
//                             >
//                               {status === "ACTIVE"
//                                 ? "Reactivate"
//                                 : status === "SUSPENDED"
//                                   ? "Suspend"
//                                   : "Remove"}
//                             </button>
//                           ))}
//                         </div>
//                       )}
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {!members.currentData.members.length && (
//               <p className="p-3 text-muted-foreground">No portal members.</p>
//             )}
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }
