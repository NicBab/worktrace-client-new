"use client";
import { Building2, MapPin } from "lucide-react";
import { Panel, field } from "@/components/ui/ReportEditorUI";
export interface CustomerOrganizationProps {
  accountId: string;
  accountName: string;
  accounts: readonly { id: string; name: string }[];
  onAccountChange?: (id: string) => void;
  locationId?: string | null;
  locations?: readonly { id: string; name: string }[];
  onLocationChange?: (id: string) => void;
}
export function CustomerOrganization({
  accountId,
  accountName,
  accounts,
  onAccountChange,
  locationId,
  locations,
  onLocationChange,
}: CustomerOrganizationProps) {
  return (
    <Panel
      title="Organization"
      subtitle="Switching organizations resets your location filter"
    >
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">{accountName}</p>
            <p className="text-xs text-muted-foreground">Customer account</p>
          </div>
          <label className="flex w-full items-center gap-2 sm:w-64">
            <Building2 className="size-4 shrink-0 text-muted-foreground" />
            <select
              aria-label="Organization"
              value={accountId}
              onChange={(e) => onAccountChange?.(e.target.value)}
              disabled={!onAccountChange}
              className={field}
            >
              {accounts.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <div>
            <p className="text-sm font-medium">Location</p>
            <p className="text-xs text-muted-foreground">
              Authorized service locations
            </p>
          </div>
          <label className="flex w-full items-center gap-2 sm:w-64">
            <MapPin className="size-4 shrink-0 text-muted-foreground" />
            <select
              aria-label="Location"
              className={field}
              value={locationId ?? ""}
              disabled={!onLocationChange || !locations?.length}
              onChange={(e) => onLocationChange?.(e.target.value)}
            >
              {!locationId && (
                <option value="">
                  {locations ? "No locations" : "Unavailable"}
                </option>
              )}
              {locations?.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </Panel>
  );
}
