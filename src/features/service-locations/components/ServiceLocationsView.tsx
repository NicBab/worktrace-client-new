"use client";

import { useState } from "react";
import { Download, MapPin, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline } from "@/components/ui/RecordPanel";
import { downloadCsv } from "@/lib/download-csv";
import { useAppSelector } from "@/store/hooks";
import type {
  ServiceLocationsPreview,
  ServiceLocationRecord,
  ServiceLocationDraft,
} from "../service-locations.types";
import {
  filterServiceLocations,
  locationCsvRows,
} from "../service-locations.utils";
import { LocationFormDialog } from "./LocationFormDialog";
import { ServiceLocationsTable } from "./ServiceLocationsTable";

type LocationDialog =
  { mode: "new" } | { mode: "edit"; location: ServiceLocationRecord };

export function ServiceLocationsView({
  previewData,
}: {
  previewData?: ServiceLocationsPreview;
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return (
    <LocationsBoard
      key={JSON.stringify([organizationId, locationId])}
      previewData={organizationId ? previewData : undefined}
    />
  );
}
function LocationsBoard({
  previewData,
}: {
  previewData?: ServiceLocationsPreview;
}) {
  const [locations, setLocations] = useState(previewData?.locations);
  const [search, setSearch] = useState("");
  const [dialog, setDialog] = useState<LocationDialog | null>(null);
  const customers = previewData?.customers ?? [];
  const employees = previewData?.employees ?? [];
  const filtered = locations
    ? filterServiceLocations(locations, customers, search)
    : undefined;

  function applyPreviewDraft(draft: ServiceLocationDraft) {
    if (!previewData || !dialog) return;
    if (dialog.mode === "edit") {
      const id = dialog.location.id;
      setLocations((previous) =>
        previous?.map((location) =>
          location.id === id ? { ...draft, id } : location,
        ),
      );
    } else {
      const record = {
        ...draft,
        id: `preview-location-${crypto.randomUUID()}`,
      };
      setLocations((previous) => [...(previous ?? []), record]);
    }
    setDialog(null);
  }
  return (
    <section className="space-y-5">
      <PageHeader
        breadcrumbs={["Administration", "Locations"]}
        title="Locations"
        description="Add and edit service locations, and control which employees and customers can reach them in the portals."
        icon={<MapPin className="size-4" />}
        actions={
          <>
            <button
              type="button"
              className={`${recordOutline} h-8 px-3 text-xs`}
              disabled={!filtered?.length}
              onClick={() => {
                if (filtered?.length)
                  downloadCsv(
                    "service-locations-preview.csv",
                    locationCsvRows(filtered, customers, employees),
                  );
              }}
            >
              <Download className="size-3.5" aria-hidden="true" /> Export
            </button>
            <Button
              className="h-8 gap-1.5 px-3 text-xs"
              disabled={!previewData}
              onClick={() => setDialog({ mode: "new" })}
            >
              <Plus className="size-3.5" aria-hidden="true" /> Add location
            </Button>
          </>
        }
      />
      {previewData && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample sites only. Changes are temporary and do
          not affect actual portal access.
        </p>
      )}
      <ServiceLocationsTable
        locations={filtered}
        customers={customers}
        employees={employees}
        search={search}
        onSearch={setSearch}
        onEdit={(location) => setDialog({ mode: "edit", location })}
        onPortalChange={(id, enabled) => {
          if (previewData)
            setLocations((previous) =>
              previous?.map((location) =>
                location.id === id
                  ? { ...location, portalAccess: enabled }
                  : location,
              ),
            );
        }}
      />
      {previewData && dialog && (
        <LocationFormDialog
          location={dialog.mode === "edit" ? dialog.location : undefined}
          customers={customers}
          employees={employees}
          onClose={() => setDialog(null)}
          onSubmit={applyPreviewDraft}
        />
      )}
    </section>
  );
}
