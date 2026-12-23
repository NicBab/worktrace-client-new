"use client";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import {
  MapPin,
  ChevronsUpDown,
  Check,
  Settings,
  X,
  type LucideIcon,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveLocation } from "@/store/slices/workspaceSlice";
import {
  useLocationContextQuery,
  useLocationsQuery,
  useChangeLocationMutation,
  useLocationAssignmentQuery,
  useSaveLocationAssignmentMutation,
  type Access,
  type Location,
  type Assignment,
} from "@/store/api/locationsApi";
import { employeeError } from "@/features/employees/employee.utils";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";
const field = "rounded border border-border bg-background px-2 py-1 text-sm";
export function LocationSelector({
  organizationId,
  owner,
}: {
  organizationId: string;
  owner: boolean;
}) {
  const q = useLocationContextQuery(organizationId, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000,
  });
  const selected = useAppSelector((s) => s.workspace.activeLocationId);
  const dispatch = useAppDispatch();
  const locations = q.currentData?.locations ?? [];
  const effective = q.isError
    ? null
    : locations.some((l) => l.id === selected)
      ? selected
      : (q.currentData?.preferredLocationId ?? null);
  useEffect(() => {
    dispatch(setActiveLocation(effective));
  }, [dispatch, effective]);
  const [open, setOpen] = useState(false);
  const [manage, setManage] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const active = locations.find((l) => l.id === effective);
  return (
    <div className="flex min-w-0 items-center gap-1">
      <div ref={ref} className="relative min-w-0">
        <button
          type="button"
          aria-label="Active location"
          aria-expanded={open}
          disabled={!owner && (q.isError || !locations.length)}
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent disabled:opacity-60"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <MapPin className="size-5" />
          </span>
          <span className="min-w-0">
            <span className="block max-w-[20vw] truncate md:max-w-36 text-sm font-medium">
              {q.isError
                ? "Location unavailable"
                : (active?.name ??
                  (q.isFetching ? "Loading…" : "No locations"))}
            </span>
            <span className="block text-xs text-muted-foreground">
              Location
            </span>
          </span>
          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
        </button>
        {open && (
          <div className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-popover shadow-xl">
            <p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted-foreground">
              Locations
            </p>
            <div className="max-h-72 overflow-y-auto p-2">
              {!q.isError &&
                locations.map((l) => (
                  <button
                    type="button"
                    key={l.id}
                    onClick={() => {
                      dispatch(setActiveLocation(l.id));
                      setOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-accent"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
                      <MapPin className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">
                        {l.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {l.code}
                        {l.isDefault ? " · Default" : ""}
                      </span>
                    </span>
                    {l.id === effective && (
                      <Check className="size-4 shrink-0 text-primary" />
                    )}
                  </button>
                ))}
            </div>
            {owner && (
              <div className="border-t border-border p-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setManage(true);
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-muted-foreground hover:bg-accent"
                >
                  <Settings className="size-5" />
                  Manage locations
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      {owner && manage && (
        <LocationManagement
          organizationId={organizationId}
          onClose={() => setManage(false)}
        />
      )}
    </div>
  );
}
function LocationManagement({
  organizationId,
  onClose,
}: {
  organizationId: string;
  onClose: () => void;
}) {
  const q = useLocationsQuery(organizationId);
  const [change, busy] = useChangeLocationMutation();
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const path = `/organization-locations/${organizationId}`;
  async function run(suffix: string, method: "POST" | "PATCH", body: object) {
    setError("");
    try {
      await change({ path: path + suffix, method, body }).unwrap();
      return true;
    } catch (e) {
      setError(employeeError(e));
      return false;
    }
  }
  return createPortal(
    <div
      role="dialog"
      aria-label="Manage locations"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4"
    >
      <section className="mt-16 max-h-[75vh] w-full max-w-lg overflow-auto rounded-xl border bg-card p-4 text-foreground space-y-3">
        <button type="button" className="float-right" onClick={onClose}>
          Close
        </button>
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <MapPin className="size-5" />
          Manage Locations
        </h2>
        {q.isError && <p role="alert">{employeeError(q.error)}</p>}
        {error && <p role="alert">{error}</p>}
        {q.currentData?.map((l) => (
          <div key={l.id} className="border-b py-2 space-y-1">
            <p>
              {l.name} ({l.code}) — {l.status}
              {l.isDefault ? " · Default" : ""}
            </p>
            <div className="flex gap-2">
              {l.status === "ACTIVE" && (
                <button
                  className={field}
                  disabled={busy.isLoading}
                  onClick={() => {
                    const n = window.prompt("Location name", l.name);
                    if (n?.trim())
                      void run("/" + l.id, "PATCH", { name: n.trim() });
                  }}
                >
                  Rename
                </button>
              )}
              {!l.isDefault && l.status === "ACTIVE" && (
                <button
                  className={field}
                  disabled={busy.isLoading}
                  onClick={() => void run("/" + l.id + "/default", "POST", {})}
                >
                  Make default
                </button>
              )}
              {!l.isDefault && (
                <button
                  className={field}
                  disabled={busy.isLoading}
                  onClick={() => {
                    if (window.confirm("Change location status?"))
                      void run(
                        "/" +
                          l.id +
                          "/" +
                          (l.status === "ACTIVE" ? "archive" : "restore"),
                        "POST",
                        {},
                      );
                  }}
                >
                  {l.status === "ACTIVE" ? "Archive" : "Restore"}
                </button>
              )}
            </div>
          </div>
        ))}
        <form
          className="flex flex-wrap gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            if (await run("", "POST", { name, code })) {
              setName("");
              setCode("");
            }
          }}
        >
          <input
            className={field}
            required
            placeholder="Location name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={field}
            required
            placeholder="Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button className={field} disabled={busy.isLoading}>
            Create
          </button>
        </form>
      </section>
    </div>,
    document.body,
  );
}
export function AccessFields({
  value,
  onChange,
  locations,
  canGrantAll,
  primary = false,
}: {
  value: Access;
  onChange: (v: Access) => void;
  locations: Pick<Location, "id" | "name" | "code">[];
  canGrantAll: boolean;
  primary?: boolean;
}) {
  return (
    <fieldset className="grid gap-4">
      <label className="grid gap-2 text-xs">
        Location access
        <select
          className={`${compactField} w-full`}
          value={value.mode}
          onChange={(e) =>
            onChange({
              mode: e.target.value as Access["mode"],
              locationIds: [],
              ...(primary ? { primaryLocationId: null } : {}),
            })
          }
        >
          <option value="ASSIGNED">Assigned locations</option>
          {(canGrantAll || value.mode === "ALL") && (
            <option value="ALL" disabled={!canGrantAll}>
              All locations
            </option>
          )}
        </select>
      </label>
      {value.mode === "ASSIGNED" && (
        <>
          <div className="grid gap-2">
            <span className="text-xs">Assigned locations</span>
            <div className="max-h-56 divide-y divide-border overflow-auto rounded-lg border border-border">
              {locations.map((l) => (
                <label
                  key={l.id}
                  className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-muted/40"
                >
                  <input
                    type="checkbox"
                    className="size-4 accent-primary"
                    checked={value.locationIds.includes(l.id)}
                    onChange={(e) => {
                      const ids = e.target.checked
                        ? [...value.locationIds, l.id]
                        : value.locationIds.filter((id) => id !== l.id);
                      onChange({
                        ...value,
                        locationIds: ids,
                        ...(primary
                          ? {
                              primaryLocationId: ids.includes(
                                value.primaryLocationId ?? "",
                              )
                                ? value.primaryLocationId
                                : null,
                            }
                          : {}),
                      });
                    }}
                  />
                  <span className="flex-1 text-sm">{l.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {l.code}
                  </span>
                </label>
              ))}
              {!locations.length && (
                <p className="p-3 text-sm text-muted-foreground">
                  No available locations.
                </p>
              )}
            </div>
          </div>
          {primary && (
            <label className="grid gap-2 text-xs">
              Primary location
              <select
                className={`${compactField} w-full`}
                value={value.primaryLocationId ?? ""}
                onChange={(e) =>
                  onChange({
                    ...value,
                    primaryLocationId: e.target.value || null,
                  })
                }
              >
                <option value="">None</option>
                {locations
                  .filter((l) => value.locationIds.includes(l.id))
                  .map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name}
                    </option>
                  ))}
              </select>
            </label>
          )}
          <p className="text-xs text-muted-foreground">
            No selections means no location access.
          </p>
        </>
      )}
    </fieldset>
  );
}

export function AssignmentEditor({
  path,
  primary = false,
  label = "Manage locations",
  icon: Icon = MapPin,
  iconOnly = false,
  disabled = false,
}: {
  path: string;
  primary?: boolean;
  label?: string;
  icon?: LucideIcon;
  iconOnly?: boolean;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const q = useLocationAssignmentQuery(path, {
    skip: !open,
    refetchOnMountOrArgChange: true,
  });
  useEffect(() => {
    if (open && dialog.current && !dialog.current.open)
      dialog.current.showModal();
  }, [open]);
  function close() {
    dialog.current?.close();
    setOpen(false);
  }
  return (
    <>
      <button
        type="button"
        aria-label={label}
        title={iconOnly ? label : undefined}
        disabled={disabled}
        className={
          iconOnly
            ? "inline-flex size-8 items-center justify-center rounded-md hover:bg-accent wt-focus-ring disabled:opacity-50"
            : "inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-accent wt-focus-ring disabled:opacity-50"
        }
        onClick={() => {
          setOpen(true);
        }}
      >
        <Icon
          className={iconOnly ? "size-4" : "size-4 text-muted-foreground"}
        />
        {!iconOnly && label}
      </button>
      {open && (
        <dialog
          ref={dialog}
          onClose={() => setOpen(false)}
          aria-label="Manage locations"
          className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/60 text-left whitespace-normal font-normal"
        >
          <div className="mb-5 flex items-start gap-3">
            <div className="flex-1">
              <h2 className="flex items-center gap-2 text-lg font-semibold">
                <MapPin className="size-5" />
                Manage Locations
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Configure location permissions.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close"
              className="rounded-md p-1 hover:bg-accent"
              onClick={close}
            >
              <X className="size-4" />
            </button>
          </div>
          {open &&
            (q.isError ? (
              <p role="alert" className="text-sm text-destructive">
                {employeeError(q.error)}
              </p>
            ) : q.currentData && !q.isFetching ? (
              <AssignmentForm
                key={path}
                path={path}
                data={q.currentData}
                primary={primary}
                close={close}
              />
            ) : (
              <p className="text-sm text-muted-foreground">
                Loading permissions…
              </p>
            ))}
        </dialog>
      )}
    </>
  );
}
function AssignmentForm({
  path,
  data,
  primary,
  close,
}: {
  path: string;
  data: Assignment;
  primary: boolean;
  close: () => void;
}) {
  const [value, setValue] = useState<Access>({
    mode: data.mode,
    locationIds: data.locationIds,
    ...(primary ? { primaryLocationId: data.primaryLocationId ?? null } : {}),
  });
  const [save, busy] = useSaveLocationAssignmentMutation();
  const [error, setError] = useState("");
  return (
    <div className="space-y-4">
      <AccessFields
        value={value}
        onChange={setValue}
        locations={data.availableLocations}
        canGrantAll={data.canGrantAll}
        primary={primary}
      />
      {value.locationIds.some(
        (id) => !data.availableLocations.some((l) => l.id === id),
      ) && (
        <button
          type="button"
          className="text-sm text-primary hover:underline"
          onClick={() =>
            setValue({
              ...value,
              locationIds: value.locationIds.filter((id) =>
                data.availableLocations.some((l) => l.id === id),
              ),
              ...(primary ? { primaryLocationId: null } : {}),
            })
          }
        >
          Remove unavailable assignments
        </button>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <button
          type="button"
          className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent"
          onClick={close}
        >
          Cancel
        </button>
        <Button
          className="text-sm"
          disabled={busy.isLoading}
          onClick={async () => {
            try {
              await save({ path, body: value }).unwrap();
              close();
            } catch (e) {
              setError(employeeError(e));
            }
          }}
        >
          {busy.isLoading ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </div>
  );
}

// "use client";
// import { useState, useEffect, useRef } from "react";
// import { createPortal } from "react-dom";
// import { MapPin, ChevronsUpDown, Check, Settings, X } from "lucide-react";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import { setActiveLocation } from "@/store/slices/workspaceSlice";
// import {
//   useLocationContextQuery,
//   useLocationsQuery,
//   useChangeLocationMutation,
//   useLocationAssignmentQuery,
//   useSaveLocationAssignmentMutation,
//   type Access,
//   type Location,
//   type Assignment,
// } from "@/store/api/locationsApi";
// import { employeeError } from "@/features/employees/employee.utils";
// import { Button } from "@/components/ui/Button";
// import { compactField } from "@/components/ui/WorkspaceTable";
// const field = "rounded border border-border bg-background px-2 py-1 text-sm";
// export function LocationSelector({
//   organizationId,
//   owner,
// }: {
//   organizationId: string;
//   owner: boolean;
// }) {
//   const q = useLocationContextQuery(organizationId, {
//     refetchOnMountOrArgChange: true,
//     pollingInterval: 30000,
//   });
//   const selected = useAppSelector((s) => s.workspace.activeLocationId);
//   const dispatch = useAppDispatch();
//   const locations = q.currentData?.locations ?? [];
//   const effective = q.isError
//     ? null
//     : locations.some((l) => l.id === selected)
//       ? selected
//       : (q.currentData?.preferredLocationId ?? null);
//   useEffect(() => {
//     dispatch(setActiveLocation(effective));
//   }, [dispatch, effective]);
//   const [open, setOpen] = useState(false);
//   const [manage, setManage] = useState(false);
//   const ref = useRef<HTMLDivElement>(null);
//   useEffect(() => {
//     function outside(e: PointerEvent) {
//       if (!ref.current?.contains(e.target as Node)) setOpen(false);
//     }
//     function escape(e: KeyboardEvent) {
//       if (e.key === "Escape") setOpen(false);
//     }
//     document.addEventListener("pointerdown", outside);
//     document.addEventListener("keydown", escape);
//     return () => {
//       document.removeEventListener("pointerdown", outside);
//       document.removeEventListener("keydown", escape);
//     };
//   }, []);
//   const active = locations.find((l) => l.id === effective);
//   return (
//     <div className="flex min-w-0 items-center gap-1">
//       <div ref={ref} className="relative min-w-0">
//         <button
//           type="button"
//           aria-label="Active location"
//           aria-expanded={open}
//           disabled={!owner && (q.isError || !locations.length)}
//           onClick={() => setOpen(!open)}
//           className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent disabled:opacity-60"
//         >
//           <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
//             <MapPin className="size-5" />
//           </span>
//           <span className="min-w-0">
//             <span className="block max-w-[20vw] truncate md:max-w-36 text-sm font-medium">
//               {q.isError
//                 ? "Location unavailable"
//                 : (active?.name ??
//                   (q.isFetching ? "Loading…" : "No locations"))}
//             </span>
//             <span className="block text-xs text-muted-foreground">
//               Location
//             </span>
//           </span>
//           <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
//         </button>
//         {open && (
//           <div className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-popover shadow-xl">
//             <p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted-foreground">
//               Locations
//             </p>
//             <div className="max-h-72 overflow-y-auto p-2">
//               {!q.isError &&
//                 locations.map((l) => (
//                   <button
//                     type="button"
//                     key={l.id}
//                     onClick={() => {
//                       dispatch(setActiveLocation(l.id));
//                       setOpen(false);
//                     }}
//                     className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-accent"
//                   >
//                     <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
//                       <MapPin className="size-5" />
//                     </span>
//                     <span className="min-w-0 flex-1">
//                       <span className="block truncate text-sm font-medium">
//                         {l.name}
//                       </span>
//                       <span className="block text-xs text-muted-foreground">
//                         {l.code}
//                         {l.isDefault ? " · Default" : ""}
//                       </span>
//                     </span>
//                     {l.id === effective && (
//                       <Check className="size-4 shrink-0 text-primary" />
//                     )}
//                   </button>
//                 ))}
//             </div>
//             {owner && (
//               <div className="border-t border-border p-2">
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setOpen(false);
//                     setManage(true);
//                   }}
//                   className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-muted-foreground hover:bg-accent"
//                 >
//                   <Settings className="size-5" />
//                   Manage locations
//                 </button>
//               </div>
//             )}
//           </div>
//         )}
//       </div>
//       {owner && manage && (
//         <LocationManagement
//           organizationId={organizationId}
//           onClose={() => setManage(false)}
//         />
//       )}
//     </div>
//   );
// }
// function LocationManagement({
//   organizationId,
//   onClose,
// }: {
//   organizationId: string;
//   onClose: () => void;
// }) {
//   const q = useLocationsQuery(organizationId);
//   const [change, busy] = useChangeLocationMutation();
//   const [error, setError] = useState("");
//   const [name, setName] = useState("");
//   const [code, setCode] = useState("");
//   const path = `/organization-locations/${organizationId}`;
//   async function run(suffix: string, method: "POST" | "PATCH", body: object) {
//     setError("");
//     try {
//       await change({ path: path + suffix, method, body }).unwrap();
//       return true;
//     } catch (e) {
//       setError(employeeError(e));
//       return false;
//     }
//   }
//   return createPortal(
//     <div
//       role="dialog"
//       aria-label="Manage locations"
//       className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4"
//     >
//       <section className="mt-16 max-h-[75vh] w-full max-w-lg overflow-auto rounded-xl border bg-card p-4 text-foreground space-y-3">
//         <button type="button" className="float-right" onClick={onClose}>
//           Close
//         </button>
//         <h2 className="flex items-center gap-2 text-lg font-semibold">
//           <MapPin className="size-5" />
//           Manage Locations
//         </h2>
//         {q.isError && <p role="alert">{employeeError(q.error)}</p>}
//         {error && <p role="alert">{error}</p>}
//         {q.currentData?.map((l) => (
//           <div key={l.id} className="border-b py-2 space-y-1">
//             <p>
//               {l.name} ({l.code}) — {l.status}
//               {l.isDefault ? " · Default" : ""}
//             </p>
//             <div className="flex gap-2">
//               {l.status === "ACTIVE" && (
//                 <button
//                   className={field}
//                   disabled={busy.isLoading}
//                   onClick={() => {
//                     const n = window.prompt("Location name", l.name);
//                     if (n?.trim())
//                       void run("/" + l.id, "PATCH", { name: n.trim() });
//                   }}
//                 >
//                   Rename
//                 </button>
//               )}
//               {!l.isDefault && l.status === "ACTIVE" && (
//                 <button
//                   className={field}
//                   disabled={busy.isLoading}
//                   onClick={() => void run("/" + l.id + "/default", "POST", {})}
//                 >
//                   Make default
//                 </button>
//               )}
//               {!l.isDefault && (
//                 <button
//                   className={field}
//                   disabled={busy.isLoading}
//                   onClick={() => {
//                     if (window.confirm("Change location status?"))
//                       void run(
//                         "/" +
//                           l.id +
//                           "/" +
//                           (l.status === "ACTIVE" ? "archive" : "restore"),
//                         "POST",
//                         {},
//                       );
//                   }}
//                 >
//                   {l.status === "ACTIVE" ? "Archive" : "Restore"}
//                 </button>
//               )}
//             </div>
//           </div>
//         ))}
//         <form
//           className="flex flex-wrap gap-2"
//           onSubmit={async (e) => {
//             e.preventDefault();
//             if (await run("", "POST", { name, code })) {
//               setName("");
//               setCode("");
//             }
//           }}
//         >
//           <input
//             className={field}
//             required
//             placeholder="Location name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <input
//             className={field}
//             required
//             placeholder="Code"
//             value={code}
//             onChange={(e) => setCode(e.target.value)}
//           />
//           <button className={field} disabled={busy.isLoading}>
//             Create
//           </button>
//         </form>
//       </section>
//     </div>,
//     document.body,
//   );
// }
// export function AccessFields({
//   value,
//   onChange,
//   locations,
//   canGrantAll,
//   primary = false,
// }: {
//   value: Access;
//   onChange: (v: Access) => void;
//   locations: Pick<Location, "id" | "name" | "code">[];
//   canGrantAll: boolean;
//   primary?: boolean;
// }) {
//   return (
//     <fieldset className="grid gap-4">
//       <label className="grid gap-2 text-xs">
//         Location access
//         <select
//           className={`${compactField} w-full`}
//           value={value.mode}
//           onChange={(e) =>
//             onChange({
//               mode: e.target.value as Access["mode"],
//               locationIds: [],
//               ...(primary ? { primaryLocationId: null } : {}),
//             })
//           }
//         >
//           <option value="ASSIGNED">Assigned locations</option>
//           {(canGrantAll || value.mode === "ALL") && (
//             <option value="ALL" disabled={!canGrantAll}>
//               All locations
//             </option>
//           )}
//         </select>
//       </label>
//       {value.mode === "ASSIGNED" && (
//         <>
//           <div className="grid gap-2">
//             <span className="text-xs">Assigned locations</span>
//             <div className="max-h-56 divide-y divide-border overflow-auto rounded-lg border border-border">
//               {locations.map((l) => (
//                 <label
//                   key={l.id}
//                   className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-muted/40"
//                 >
//                   <input
//                     type="checkbox"
//                     className="size-4 accent-primary"
//                     checked={value.locationIds.includes(l.id)}
//                     onChange={(e) => {
//                       const ids = e.target.checked
//                         ? [...value.locationIds, l.id]
//                         : value.locationIds.filter((id) => id !== l.id);
//                       onChange({
//                         ...value,
//                         locationIds: ids,
//                         ...(primary
//                           ? {
//                               primaryLocationId: ids.includes(
//                                 value.primaryLocationId ?? "",
//                               )
//                                 ? value.primaryLocationId
//                                 : null,
//                             }
//                           : {}),
//                       });
//                     }}
//                   />
//                   <span className="flex-1 text-sm">{l.name}</span>
//                   <span className="text-xs text-muted-foreground">
//                     {l.code}
//                   </span>
//                 </label>
//               ))}
//               {!locations.length && (
//                 <p className="p-3 text-sm text-muted-foreground">
//                   No available locations.
//                 </p>
//               )}
//             </div>
//           </div>
//           {primary && (
//             <label className="grid gap-2 text-xs">
//               Primary location
//               <select
//                 className={`${compactField} w-full`}
//                 value={value.primaryLocationId ?? ""}
//                 onChange={(e) =>
//                   onChange({
//                     ...value,
//                     primaryLocationId: e.target.value || null,
//                   })
//                 }
//               >
//                 <option value="">None</option>
//                 {locations
//                   .filter((l) => value.locationIds.includes(l.id))
//                   .map((l) => (
//                     <option key={l.id} value={l.id}>
//                       {l.name}
//                     </option>
//                   ))}
//               </select>
//             </label>
//           )}
//           <p className="text-xs text-muted-foreground">
//             No selections means no location access.
//           </p>
//         </>
//       )}
//     </fieldset>
//   );
// }

// export function AssignmentEditor({
//   path,
//   primary = false,
//   label = "Manage locations",
// }: {
//   path: string;
//   primary?: boolean;
//   label?: string;
// }) {
//   const [open, setOpen] = useState(false);
//   const dialog = useRef<HTMLDialogElement>(null);
//   const q = useLocationAssignmentQuery(path, {
//     skip: !open,
//     refetchOnMountOrArgChange: true,
//   });
//   useEffect(() => {
//     if (open && dialog.current && !dialog.current.open)
//       dialog.current.showModal();
//   }, [open]);
//   function close() {
//     dialog.current?.close();
//     setOpen(false);
//   }
//   return (
//     <>
//       <button
//         type="button"
//         className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-accent wt-focus-ring"
//         onClick={() => {
//           setOpen(true);
//         }}
//       >
//         <MapPin className="size-4 text-muted-foreground" />
//         {label}
//       </button>
//       {open &&
//         createPortal(
//           <dialog
//             ref={dialog}
//             onClose={() => setOpen(false)}
//             aria-label="Manage locations"
//             className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/80 text-left whitespace-normal font-normal"
//           >
//             <div className="mb-5 flex items-start gap-3">
//               <div className="flex-1">
//                 <h2 className="flex items-center gap-2 text-lg font-semibold">
//                   <MapPin className="size-5" />
//                   Manage Locations
//                 </h2>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Configure location permissions.
//                 </p>
//               </div>
//               <button
//                 type="button"
//                 aria-label="Close"
//                 className="rounded-md p-1 hover:bg-accent"
//                 onClick={close}
//               >
//                 <X className="size-4" />
//               </button>
//             </div>
//             {open &&
//               (q.isError ? (
//                 <p role="alert" className="text-sm text-destructive">
//                   {employeeError(q.error)}
//                 </p>
//               ) : q.currentData && !q.isFetching ? (
//                 <AssignmentForm
//                   key={path}
//                   path={path}
//                   data={q.currentData}
//                   primary={primary}
//                   close={close}
//                 />
//               ) : (
//                 <p className="text-sm text-muted-foreground">
//                   Loading permissions…
//                 </p>
//               ))}
//           </dialog>,
//           document.body,
//         )}
//     </>
//   );
// }
// function AssignmentForm({
//   path,
//   data,
//   primary,
//   close,
// }: {
//   path: string;
//   data: Assignment;
//   primary: boolean;
//   close: () => void;
// }) {
//   const [value, setValue] = useState<Access>({
//     mode: data.mode,
//     locationIds: data.locationIds,
//     ...(primary ? { primaryLocationId: data.primaryLocationId ?? null } : {}),
//   });
//   const [save, busy] = useSaveLocationAssignmentMutation();
//   const [error, setError] = useState("");
//   return (
//     <div className="space-y-4">
//       <AccessFields
//         value={value}
//         onChange={setValue}
//         locations={data.availableLocations}
//         canGrantAll={data.canGrantAll}
//         primary={primary}
//       />
//       {value.locationIds.some(
//         (id) => !data.availableLocations.some((l) => l.id === id),
//       ) && (
//         <button
//           type="button"
//           className="text-sm text-primary hover:underline"
//           onClick={() =>
//             setValue({
//               ...value,
//               locationIds: value.locationIds.filter((id) =>
//                 data.availableLocations.some((l) => l.id === id),
//               ),
//               ...(primary ? { primaryLocationId: null } : {}),
//             })
//           }
//         >
//           Remove unavailable assignments
//         </button>
//       )}
//       {error && (
//         <p role="alert" className="text-sm text-destructive">
//           {error}
//         </p>
//       )}
//       <div className="flex justify-end gap-2 border-t border-border pt-4">
//         <button
//           type="button"
//           className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent"
//           onClick={close}
//         >
//           Cancel
//         </button>
//         <Button
//           className="text-sm"
//           disabled={busy.isLoading}
//           onClick={async () => {
//             try {
//               await save({ path, body: value }).unwrap();
//               close();
//             } catch (e) {
//               setError(employeeError(e));
//             }
//           }}
//         >
//           {busy.isLoading ? "Saving…" : "Save changes"}
//         </Button>
//       </div>
//     </div>
//   );
// }

// 'use client';
// import { useState, useEffect, useRef } from 'react';
// import { createPortal } from 'react-dom';
// import { MapPin, ChevronsUpDown, Check, Settings, X } from 'lucide-react';
// import { useAppDispatch,useAppSelector } from '@/store/hooks';
// import { setActiveLocation } from '@/store/slices/workspaceSlice';
// import { useLocationContextQuery,useLocationsQuery,useChangeLocationMutation,useLocationAssignmentQuery,useSaveLocationAssignmentMutation,type Access,type Location,type Assignment } from '@/store/api/locationsApi';
// import { employeeError } from '@/features/employees/employee.utils';
// import { Button } from '@/components/ui/Button';
// import { compactField } from '@/components/ui/WorkspaceTable';
// const field='rounded border border-border bg-background px-2 py-1 text-sm';
// export function LocationSelector({organizationId,owner}:{organizationId:string;owner:boolean}) {
//  const q=useLocationContextQuery(organizationId,{refetchOnMountOrArgChange:true,pollingInterval:30000});
//  const selected=useAppSelector(s=>s.workspace.activeLocationId); const dispatch=useAppDispatch();
//  const locations=q.currentData?.locations??[];
//  const effective=q.isError?null:locations.some(l=>l.id===selected)?selected:q.currentData?.preferredLocationId??null;
//  useEffect(()=>{dispatch(setActiveLocation(effective));},[dispatch,effective]);
//  const [open,setOpen]=useState(false); const [manage,setManage]=useState(false); const ref=useRef<HTMLDivElement>(null);
//  useEffect(()=>{function outside(e:PointerEvent){if(!ref.current?.contains(e.target as Node))setOpen(false);}function escape(e:KeyboardEvent){if(e.key==='Escape')setOpen(false);}document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};},[]);
//  const active=locations.find(l=>l.id===effective);
//  return <div className="flex min-w-0 items-center gap-1"><div ref={ref} className="relative min-w-0"><button type="button" aria-label="Active location" aria-expanded={open} disabled={!owner&&(q.isError||!locations.length)} onClick={()=>setOpen(!open)} className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent disabled:opacity-60"><span className="grid size-8 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground"><MapPin className="size-5"/></span><span className="min-w-0"><span className="block max-w-[20vw] truncate md:max-w-36 text-sm font-medium">{q.isError?'Location unavailable':active?.name??(q.isFetching?'Loading…':'No locations')}</span><span className="block text-xs text-muted-foreground">Location</span></span><ChevronsUpDown className="size-4 shrink-0 text-muted-foreground"/></button>{open&&<div className="absolute left-0 top-full z-50 mt-2 w-64 max-w-[85vw] rounded-xl border border-border bg-popover shadow-xl"><p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted-foreground">Locations</p><div className="max-h-72 overflow-y-auto p-2">{!q.isError&&locations.map(l=><button type="button" key={l.id} onClick={()=>{dispatch(setActiveLocation(l.id));setOpen(false);}} className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-accent"><span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground"><MapPin className="size-5"/></span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{l.name}</span><span className="block text-xs text-muted-foreground">{l.code}{l.isDefault?' · Default':''}</span></span>{l.id===effective&&<Check className="size-4 shrink-0 text-primary"/>}</button>)}</div>{owner&&<div className="border-t border-border p-2"><button type="button" onClick={()=>{setOpen(false);setManage(true);}} className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-muted-foreground hover:bg-accent"><Settings className="size-5"/>Manage locations</button></div>}</div>}</div>{owner&&manage&&<LocationManagement organizationId={organizationId} onClose={()=>setManage(false)}/>}</div>;
// }
// function LocationManagement({organizationId,onClose}:{organizationId:string;onClose:()=>void}) {
//  const q=useLocationsQuery(organizationId); const [change,busy]=useChangeLocationMutation(); const [error,setError]=useState(''); const [name,setName]=useState(''); const [code,setCode]=useState('');
//  const path=`/organization-locations/${organizationId}`;
//  async function run(suffix:string,method:'POST'|'PATCH',body:object){setError('');try{await change({path:path+suffix,method,body}).unwrap();return true;}catch(e){setError(employeeError(e));return false;}}
//  return createPortal(<div role="dialog" aria-label="Manage locations" className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4"><section className="mt-16 max-h-[75vh] w-full max-w-lg overflow-auto rounded-xl border bg-card p-4 text-foreground space-y-3"><button type="button" className="float-right" onClick={onClose}>Close</button><h2 className="flex items-center gap-2 text-lg font-semibold"><MapPin className="size-5"/>Manage Locations</h2>{q.isError&&<p role="alert">{employeeError(q.error)}</p>}{error&&<p role="alert">{error}</p>}{q.currentData?.map(l=><div key={l.id} className="border-b py-2 space-y-1"><p>{l.name} ({l.code}) — {l.status}{l.isDefault?' · Default':''}</p><div className="flex gap-2">{l.status==='ACTIVE'&&<button className={field} disabled={busy.isLoading} onClick={()=>{const n=window.prompt('Location name',l.name);if(n?.trim())void run('/'+l.id,'PATCH',{name:n.trim()});}}>Rename</button>}{!l.isDefault&&l.status==='ACTIVE'&&<button className={field} disabled={busy.isLoading} onClick={()=>void run('/'+l.id+'/default','POST',{})}>Make default</button>}{!l.isDefault&&<button className={field} disabled={busy.isLoading} onClick={()=>{if(window.confirm('Change location status?'))void run('/'+l.id+'/'+(l.status==='ACTIVE'?'archive':'restore'),'POST',{});}}>{l.status==='ACTIVE'?'Archive':'Restore'}</button>}</div></div>)}<form className="flex flex-wrap gap-2" onSubmit={async e=>{e.preventDefault();if(await run('','POST',{name,code})){setName('');setCode('');}}}><input className={field} required placeholder="Location name" value={name} onChange={e=>setName(e.target.value)}/><input className={field} required placeholder="Code" value={code} onChange={e=>setCode(e.target.value)}/><button className={field} disabled={busy.isLoading}>Create</button></form></section></div>,document.body);
// }
// export function AccessFields({value,onChange,locations,canGrantAll,primary=false}:{value:Access;onChange:(v:Access)=>void;locations:Pick<Location,'id'|'name'|'code'>[];canGrantAll:boolean;primary?:boolean}) {
//  return <fieldset className="grid gap-4">
//   <label className="grid gap-2 text-xs">Location access
//    <select className={`${compactField} w-full`} value={value.mode} onChange={e=>onChange({mode:e.target.value as Access['mode'],locationIds:[],...(primary?{primaryLocationId:null}:{})})}>
//     <option value="ASSIGNED">Assigned locations</option>{(canGrantAll||value.mode==='ALL')&&<option value="ALL" disabled={!canGrantAll}>All locations</option>}
//    </select>
//   </label>
//   {value.mode==='ASSIGNED'&&<><div className="grid gap-2"><span className="text-xs">Assigned locations</span><div className="max-h-56 divide-y divide-border overflow-auto rounded-lg border border-border">{locations.map(l=><label key={l.id} className="flex cursor-pointer items-center gap-3 px-3 py-2.5 hover:bg-muted/40"><input type="checkbox" className="size-4 accent-primary" checked={value.locationIds.includes(l.id)} onChange={e=>{const ids=e.target.checked?[...value.locationIds,l.id]:value.locationIds.filter(id=>id!==l.id);onChange({...value,locationIds:ids,...(primary?{primaryLocationId:ids.includes(value.primaryLocationId??'')?value.primaryLocationId:null}:{})});}}/><span className="flex-1 text-sm">{l.name}</span><span className="text-xs text-muted-foreground">{l.code}</span></label>)}{!locations.length&&<p className="p-3 text-sm text-muted-foreground">No available locations.</p>}</div></div>{primary&&<label className="grid gap-2 text-xs">Primary location<select className={`${compactField} w-full`} value={value.primaryLocationId??''} onChange={e=>onChange({...value,primaryLocationId:e.target.value||null})}><option value="">None</option>{locations.filter(l=>value.locationIds.includes(l.id)).map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label>}<p className="text-xs text-muted-foreground">No selections means no location access.</p></>}
//  </fieldset>;
// }

// export function AssignmentEditor({path,primary=false,label="Manage locations"}:{path:string;primary?:boolean;label?:string}){const [open,setOpen]=useState(false);const dialog=useRef<HTMLDialogElement>(null);const q=useLocationAssignmentQuery(path,{skip:!open,refetchOnMountOrArgChange:true});function close(){dialog.current?.close();setOpen(false);}return <><button type="button" className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-accent wt-focus-ring" onClick={()=>{setOpen(true);dialog.current?.showModal();}}><MapPin className="size-4 text-muted-foreground"/>{label}</button><dialog ref={dialog} onClose={()=>setOpen(false)} aria-label="Manage locations" className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/80"><div className="mb-5 flex items-start gap-3"><div className="flex-1"><h2 className="flex items-center gap-2 text-lg font-semibold"><MapPin className="size-5"/>Manage Locations</h2><p className="mt-1 text-sm text-muted-foreground">Configure location permissions.</p></div><button type="button" aria-label="Close" className="rounded-md p-1 hover:bg-accent" onClick={close}><X className="size-4"/></button></div>{open&&(q.isError?<p role="alert" className="text-sm text-destructive">{employeeError(q.error)}</p>:q.currentData&&!q.isFetching?<AssignmentForm key={path} path={path} data={q.currentData} primary={primary} close={close}/>:<p className="text-sm text-muted-foreground">Loading permissions…</p>)}</dialog></>;}
// function AssignmentForm({path,data,primary,close}:{path:string;data:Assignment;primary:boolean;close:()=>void}){const [value,setValue]=useState<Access>({mode:data.mode,locationIds:data.locationIds,...(primary?{primaryLocationId:data.primaryLocationId??null}:{})});const [save,busy]=useSaveLocationAssignmentMutation();const [error,setError]=useState('');return <div className="space-y-4"><AccessFields value={value} onChange={setValue} locations={data.availableLocations} canGrantAll={data.canGrantAll} primary={primary}/>{value.locationIds.some(id=>!data.availableLocations.some(l=>l.id===id))&&<button type="button" className="text-sm text-primary hover:underline" onClick={()=>setValue({...value,locationIds:value.locationIds.filter(id=>data.availableLocations.some(l=>l.id===id)),...(primary?{primaryLocationId:null}:{})})}>Remove unavailable assignments</button>}{error&&<p role="alert" className="text-sm text-destructive">{error}</p>}<div className="flex justify-end gap-2 border-t border-border pt-4"><button type="button" className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent" onClick={close}>Cancel</button><Button className="text-sm" disabled={busy.isLoading} onClick={async()=>{try{await save({path,body:value}).unwrap();close();}catch(e){setError(employeeError(e));}}}>{busy.isLoading?'Saving…':'Save changes'}</Button></div></div>;}
