"use client";

import { useState } from "react";
import { Car, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { FleetVehicle } from "../fleet.types";
import { FleetFormDialog } from "./FleetFormDialog";
import { FleetMetrics } from "./FleetMetrics";
import { FleetTable } from "./FleetTable";

type FleetDialog =
  | { mode: "new"; unitNumber: string }
  | { mode: "edit"; vehicle: FleetVehicle };

export function FleetView({
  vehicles,
  preview = false,
}: {
  vehicles?: readonly FleetVehicle[];
  preview?: boolean;
}) {
  const [dialog, setDialog] = useState<FleetDialog | null>(null);
  const canPreviewForms = preview && vehicles !== undefined;

  function openNewVehicle() {
    if (canPreviewForms) {
      setDialog({
        mode: "new",
        unitNumber: `V-${Date.now().toString(36).toUpperCase().slice(-5)}`,
      });
    }
  }

  return (
    <section className="space-y-6">
      <PageHeader
        title="Fleet"
        description="Track vehicles, mileage, inspections, and maintenance schedules."
        breadcrumbs={[]}
        icon={<Car className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!canPreviewForms}
            title={
              canPreviewForms ? undefined : "Fleet API is not connected yet"
            }
            onClick={openNewVehicle}
          >
            <Plus className="size-4" />
            New Vehicle
          </Button>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <FleetMetrics vehicles={vehicles} />
      <FleetTable
        vehicles={vehicles}
        onEdit={
          canPreviewForms
            ? (vehicle) => setDialog({ mode: "edit", vehicle })
            : undefined
        }
      />
      {canPreviewForms && dialog && (
        <FleetFormDialog
          vehicle={dialog.mode === "edit" ? dialog.vehicle : undefined}
          unitNumber={dialog.mode === "new" ? dialog.unitNumber : undefined}
          onClose={() => setDialog(null)}
        />
      )}
    </section>
  );
}
