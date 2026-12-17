"use client";
import { useState } from "react";
import { ArrowLeft, Download, Mail, Phone, UsersRound } from "lucide-react";
import { RoleBadge, StatusBadge, UserAvatar, compactField } from "@/components/ui/WorkspaceTable";
import { useLocationAssignmentQuery, useSaveLocationAssignmentMutation } from "@/store/api/locationsApi";
import type { Employee, EmployeeChange, ManageableRole } from "../employee.types";
import { employeeError, roleLabels } from "../employee.utils";
import { EmployeeActions } from "./EmployeeActions";
import { exportTeam } from "./teamExport";
export function EmployeeDetail({ organizationId, member, allowedRoles, busy, onChange, onBack, error }: {
  organizationId: string;
  member: Employee;
  allowedRoles: ManageableRole[];
  busy: boolean;
  onChange: (member: Employee, change: EmployeeChange) => Promise<void>;
  onBack: () => void;
  error: string;
}) {
  const name = `${member.user.firstName} ${member.user.lastName}`;
  const path = `/memberships/${organizationId}/${member.id}/locations`;
  const query = useLocationAssignmentQuery(path, { skip: !member.canManage });
  const [save, saving] = useSaveLocationAssignmentMutation();
  const [search, setSearch] = useState("");
  const [locationError, setLocationError] = useState("");
  const data = query.currentData;
  const locations = data?.availableLocations ?? [];
  const enabled = locations.filter((l) => data?.mode === "ALL" || data?.locationIds.includes(l.id));
  async function toggle(id: string) {
    if (!data || data.mode === "ALL" || saving.isLoading || query.isFetching)
      return;
    const ids = data.locationIds.includes(id) ? data.locationIds.filter((value) => value !== id) : [...data.locationIds, id];
    setLocationError("");
    try {
      await save({ path, body: { mode: "ASSIGNED", locationIds: ids, primaryLocationId: ids.includes(data.primaryLocationId ?? "") ? data.primaryLocationId : null } }).unwrap();
      await query.refetch();
    }
    catch (error) {
      setLocationError(employeeError(error));
    }
  }
  return (<div style={{ display: "grid", gap: 24 }}>
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-2"><nav className="flex items-center gap-2 text-xs text-muted-foreground"><button onClick={onBack} className="inline-flex items-center gap-1"><ArrowLeft className="size-3.5" /> Back</button> / Administration / <button onClick={onBack}>Team</button> / {name}</nav><h2 className="flex items-center gap-2 text-xl font-semibold"><span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary"><UsersRound className="size-4" /></span>{name}</h2><p className="text-sm text-muted-foreground">{roleLabels[member.role]} · {member.user.email}</p></div>
      <div className="flex items-center gap-2"><button className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm" onClick={() => exportTeam([[name, member.user.email, member.user.phone ?? "", roleLabels[member.role], member.status]])}><Download className="size-4" /> Export</button><EmployeeActions member={member} allowedRoles={allowedRoles} busy={busy} onChange={onChange} /></div>
    </header>
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", gap: 16 }}>
      <section className="wt-surface" style={{ flex: "1 1 240px", minWidth: 0 }}><h3 className="border-b border-border px-4 py-3 text-sm font-medium">Profile</h3><div className="p-4" style={{ display: "grid", gap: 16 }}><div className="flex items-center gap-3"><UserAvatar {...member.user} /><div><p className="text-sm font-medium">{name}</p><p className="text-xs text-muted-foreground">{roleLabels[member.role]}</p></div></div><div className="flex justify-between text-sm"><span className="text-muted-foreground">Status</span><StatusBadge status={member.status} /></div><div className="flex justify-between text-sm"><span className="text-muted-foreground">Role</span><RoleBadge role={roleLabels[member.role]} /></div><div className="flex justify-between text-sm"><span className="text-muted-foreground">Last active</span>—</div><div className="text-xs text-muted-foreground break-all">Member ID: {member.id}</div><p className="flex items-center gap-2 border-t border-border pt-4 text-sm break-all"><Mail className="size-4 shrink-0" />{member.user.email}</p><p className="flex items-center gap-2 text-sm"><Phone className="size-4 shrink-0" />{member.user.phone || "—"}</p></div></section>
      <section className="wt-surface" style={{ flex: "3 1 420px", minWidth: 0 }}><header className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4"><div><h3 className="text-sm font-medium">Portal locations</h3><p className="text-xs text-muted-foreground">{data ? `${enabled.length} of ${locations.length} available locations enabled for this member's portal` : "Location permissions"}</p></div><input aria-label="Search locations" placeholder="Search locations…" className={compactField} style={{ width: 180, maxWidth: "100%" }} value={search} onChange={(e) => setSearch(e.target.value)} /></header>
        {!member.canManage ? <p className="p-4 text-sm text-muted-foreground">Location permissions are read-only for your account.</p> : query.isError ? <p role="alert" className="p-4 text-sm text-destructive">{employeeError(query.error)}</p> : !data ? <p className="p-4 text-sm text-muted-foreground">Loading locations…</p> : <>{data.mode === "ALL" && <p className="border-b border-border p-3 text-xs text-muted-foreground">All-location access is enabled. Use member actions to change the access mode.</p>}{locations.filter((l) => `${l.name} ${l.code}`.toLowerCase().includes(search.toLowerCase())).map((l) => <div key={l.id} className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 last:border-b-0"><div><p className="text-sm font-medium">{l.name}</p><p className="text-xs text-muted-foreground">{l.code}</p></div><button type="button" role="switch" aria-label={`Access to ${l.name}`} aria-checked={enabled.some((item) => item.id === l.id)} disabled={data.mode === "ALL" || saving.isLoading || query.isFetching} onClick={() => void toggle(l.id)} className={`relative h-5 w-9 shrink-0 rounded-full ${enabled.some((item) => item.id === l.id) ? "bg-primary" : "bg-muted"}`}><span className="absolute top-0.5 size-4 rounded-full bg-background" style={{ left: enabled.some((item) => item.id === l.id) ? 18 : 2 }} /></button></div>)}</>}
        {locationError && <p role="alert" className="p-3 text-sm text-destructive">{locationError}</p>}
      </section>
    </div>
  </div>);
}
