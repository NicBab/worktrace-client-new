"use client";

import { useState } from "react";
import { Pencil, Plus, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Switch } from "@/components/ui/Switch";
import { AssignmentEditor } from "@/features/locations/LocationControls";
import {
  useLocationAssignmentQuery,
  useSaveLocationAssignmentMutation,
  type Location,
} from "@/store/api/locationsApi";
import { employeeError } from "@/features/employees/employee.utils";
import { CustomerAccess } from "./CustomerAccess";
import { outline } from "./CustomerPresentation";
import type { Customer } from "../customer.types";

export function CustomerSites({
  customer,
  canManage,
}: {
  customer: Customer;
  canManage: boolean;
}) {
  const path = `/customers/${customer.organizationId}/${customer.id}/locations`;
  const query = useLocationAssignmentQuery(path, {
    skip: !canManage,
    refetchOnMountOrArgChange: true,
  });
  const [save, saving] = useSaveLocationAssignmentMutation();
  const [showAccess, setShowAccess] = useState(false);
  const [error, setError] = useState("");
  const assignment = query.isError ? undefined : query.currentData;
  const locations =
    assignment?.availableLocations.filter((location) =>
      assignment.mode === "ALL"
        ? location.status === "ACTIVE"
        : assignment.locationIds.includes(location.id),
    ) ?? [];
  const activeCount = locations.filter(
    (location) => location.status === "ACTIVE",
  ).length;
  const busy = query.isFetching || saving.isLoading;

  async function removePortalAccess(location: Location) {
    // ALL includes future locations. Changing that policy must be explicit in
    // the existing assignment editor, not an implicit conversion.
    if (!assignment || assignment.mode !== "ASSIGNED" || busy || !canManage)
      return;
    if (
      !window.confirm(
        `Remove ${location.name} from this customer's portal locations? You can add it again using Add.`,
      )
    )
      return;
    setError("");
    try {
      await save({
        path,
        body: {
          mode: "ASSIGNED",
          locationIds: assignment.locationIds.filter(
            (id) => id !== location.id,
          ),
        },
      }).unwrap();
    } catch (cause) {
      setError(employeeError(cause));
    }
  }

  return (
    <div className="space-y-4">
      <section className="wt-surface overflow-hidden">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-medium">Portal locations</h2>
            {assignment && (
              <p className="mt-1 text-xs text-muted-foreground">
                {activeCount} active · {activeCount} live in the customer portal
              </p>
            )}
          </div>
          {canManage && (
            <AssignmentEditor
              path={path}
              label="Add"
              icon={Plus}
              disabled={saving.isLoading}
            />
          )}
        </header>
        {error && (
          <p role="alert" className="px-4 py-3 text-sm text-destructive">
            {error}
          </p>
        )}
        {!canManage ? (
          <p className="p-4 text-sm text-muted-foreground">
            You do not have permission to manage customer locations.
          </p>
        ) : query.isError ? (
          <p role="alert" className="p-4 text-sm text-destructive">
            Unable to load location permissions. {employeeError(query.error)}
          </p>
        ) : !assignment ? (
          <p className="p-4 text-sm text-muted-foreground">
            Loading locations…
          </p>
        ) : locations.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">
            No assigned locations. Use Add to assign a location to this
            customer.
          </p>
        ) : (
          <div className="divide-y divide-border">
            {locations.map((location) => {
              const active = location.status === "ACTIVE";
              return (
                <div
                  key={location.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium">
                        {location.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {location.code}
                      </span>
                      <span
                        className={`rounded border px-1.5 py-0.5 text-xs ${active ? "border-emerald-500/30 text-emerald-500" : "border-border text-muted-foreground"}`}
                      >
                        {active ? "Active" : "Inactive"}
                      </span>
                      {active && (
                        <span className="rounded border border-primary/30 px-1.5 py-0.5 text-xs text-primary">
                          Portal
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      Active
                      <Switch
                        checked={active}
                        onCheckedChange={() => {}}
                        disabled
                        aria-label={`Active status of ${location.name}`}
                        title="Location status is managed at the organization level."
                        className="disabled:opacity-100"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      Portal
                      <Switch
                        checked={active}
                        onCheckedChange={() =>
                          void removePortalAccess(location)
                        }
                        disabled={
                          !active || assignment.mode !== "ASSIGNED" || busy
                        }
                        aria-label={`Portal access for ${location.name}`}
                        title={
                          assignment.mode === "ALL"
                            ? "All locations access is enabled. Edit location permissions to change this policy."
                            : "Remove location from this customer's portal."
                        }
                      />
                    </div>
                    <AssignmentEditor
                      path={path}
                      label={`Edit location permissions for ${location.name}`}
                      icon={Pencil}
                      iconOnly
                      disabled={busy}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {canManage && (
          <div className="border-t border-border px-4 py-3">
            <Button
              className={outline}
              onClick={() => setShowAccess(!showAccess)}
              aria-expanded={showAccess}
            >
              <UserPlus className="mr-2 size-4" />
              {showAccess
                ? "Close portal access"
                : "Invite customer / Manage portal access"}
            </Button>
          </div>
        )}
      </section>
      {showAccess && canManage && <CustomerAccess id={customer.id} />}
    </div>
  );
}
