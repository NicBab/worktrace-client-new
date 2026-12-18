"use client";
import { Building2, MapPin } from "lucide-react";
import { Panel } from "@/components/ui/ReportEditorUI";
import { SelectField } from "@/components/ui/SelectField";
export function EmployeeOrganization({
  organizationId,
  organizationName,
  organizations,
  onOrganizationChange,
  locationId,
  locations,
  onLocationChange,
  locationStatus,
}: {
  organizationId: string;
  organizationName: string;
  organizations: { id: string; name: string }[];
  onOrganizationChange: (id: string) => void;
  locationId: string | null;
  locations: { id: string; name: string }[];
  onLocationChange: (id: string) => void;
  locationStatus: string;
}) {
  return (
    <Panel
      title="Organization"
      subtitle="Switching organizations resets your location filter"
    >
      <div className="divide-y divide-border px-4">
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="min-w-0">
            <p className="text-sm font-medium break-words">
              {organizationName}
            </p>
            <p className="text-xs text-muted-foreground">
              Current organization
            </p>
          </div>
          <div className="relative w-full min-w-0 sm:w-64">
            <Building2
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <SelectField
              aria-label="Organization"
              className="pl-9"
              value={organizationId}
              onChange={(event) => onOrganizationChange(event.target.value)}
            >
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="text-sm font-medium">Location</p>
            <p className="text-xs text-muted-foreground">
              Select an authorized location.
            </p>
          </div>
          <div className="relative w-full min-w-0 sm:w-64">
            <MapPin
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <SelectField
              aria-label="Location"
              className="pl-9"
              value={locationId ?? ""}
              disabled={!locations.length}
              onChange={(event) => onLocationChange(event.target.value)}
            >
              {!locationId && <option value="">{locationStatus}</option>}
              {locations.map((location) => (
                <option key={location.id} value={location.id}>
                  {location.name}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
      </div>
    </Panel>
  );
}
