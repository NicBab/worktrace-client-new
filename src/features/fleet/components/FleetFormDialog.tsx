import { useId, useState, type InputHTMLAttributes } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { FleetVehicle } from "../fleet.types";
import {
  fleetFuelLabels,
  fleetStatuses,
  fleetStatusLabels,
  isFleetCalendarDate,
} from "../fleet.utils";

function VehicleInput({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <input
        {...props}
        className={`${compactField} w-full min-w-0 placeholder:text-muted-foreground`}
      />
    </label>
  );
}

export function FleetFormDialog({
  vehicle,
  unitNumber,
  onClose,
}: {
  vehicle?: FleetVehicle;
  unitNumber?: string;
  onClose: () => void;
}) {
  const id = useId();
  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);
  const statusOptions = [
    ...fleetStatuses,
    ...(vehicle?.status === "active" || vehicle?.status === "in_shop"
      ? [vehicle.status]
      : []),
  ];

  return (
    <FormDialog
      title={vehicle ? "Edit Vehicle" : "New Vehicle"}
      className="max-w-2xl"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setFeedback(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const field = (name: string) => String(form.get(name) ?? "").trim();
          const year = field("year");

          if (!field("unitNumber")) {
            setFeedback({ message: "Enter a unit number.", error: true });
            return;
          }

          if (
            !statusOptions.some((value) => value === field("status")) ||
            !Object.keys(fleetFuelLabels).includes(field("fuelType"))
          ) {
            setFeedback({
              message: "Select a valid fuel type and vehicle status.",
              error: true,
            });
            return;
          }

          if (
            year &&
            (!Number.isInteger(Number(year)) ||
              Number(year) < 1 ||
              Number(year) > 9999)
          ) {
            setFeedback({ message: "Enter a valid year.", error: true });
            return;
          }

          if (
            ["mileage", "engineHours"].some((name) => {
              const value = field(name);
              return (
                value && (!Number.isFinite(Number(value)) || Number(value) < 0)
              );
            })
          ) {
            setFeedback({
              message: "Enter non-negative mileage and engine hours.",
              error: true,
            });
            return;
          }

          if (
            [
              "inspectionDueDate",
              "maintenanceDueDate",
              "registrationExpiry",
              "insuranceExpiry",
            ].some((name) => {
              const value = field(name);
              return value && !isFleetCalendarDate(value);
            })
          ) {
            setFeedback({ message: "Enter valid calendar dates.", error: true });
            return;
          }

          setFeedback({
            message: vehicle
              ? "Development preview — no vehicle changes have been saved."
              : "Development preview — no vehicle has been added.",
            error: false,
          });
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <VehicleInput
            label="Unit Number *"
            name="unitNumber"
            defaultValue={vehicle?.unitNumber ?? unitNumber ?? ""}
            required
          />
          <VehicleInput
            label="Make"
            name="make"
            defaultValue={vehicle?.make ?? ""}
            placeholder="Ford"
          />
          <VehicleInput
            label="Model"
            name="model"
            defaultValue={vehicle?.model ?? ""}
            placeholder="F-250"
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <VehicleInput
            label="Year"
            name="year"
            type="number"
            min={1}
            max={9999}
            step={1}
            defaultValue={vehicle?.year}
          />
          <div className="min-w-0 space-y-2">
            <label htmlFor={`${id}-fuel`} className="block text-sm font-medium">
              Fuel Type
            </label>
            <SelectField
              id={`${id}-fuel`}
              name="fuelType"
              defaultValue={vehicle?.fuelType ?? "gasoline"}
            >
              {Object.entries(fleetFuelLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
          <div className="min-w-0 space-y-2">
            <label htmlFor={`${id}-status`} className="block text-sm font-medium">
              Status
            </label>
            <SelectField
              id={`${id}-status`}
              name="status"
              defaultValue={vehicle?.status ?? "available"}
            >
              {statusOptions.map((value) => (
                <option key={value} value={value}>
                  {fleetStatusLabels[value]}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <VehicleInput
            label="VIN"
            name="vin"
            defaultValue={vehicle?.vin ?? ""}
          />
          <VehicleInput
            label="License Plate"
            name="licensePlate"
            defaultValue={vehicle?.licensePlate ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <VehicleInput
            label="Current Driver"
            name="currentDriverName"
            defaultValue={vehicle?.currentDriverName ?? ""}
          />
          <VehicleInput
            label="Current Crew"
            name="currentCrewName"
            defaultValue={vehicle?.currentCrewName ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <VehicleInput
            label="Mileage"
            name="mileage"
            type="number"
            min={0}
            step="any"
            defaultValue={vehicle?.mileage}
          />
          <VehicleInput
            label="Engine Hours"
            name="engineHours"
            type="number"
            min={0}
            step="any"
            defaultValue={vehicle?.engineHours}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <VehicleInput
            label="Inspection Due"
            name="inspectionDueDate"
            type="date"
            defaultValue={vehicle?.inspectionDueDate ?? ""}
          />
          <VehicleInput
            label="Maintenance Due"
            name="maintenanceDueDate"
            type="date"
            defaultValue={vehicle?.maintenanceDueDate ?? ""}
          />
          <VehicleInput
            label="Registration Expiry"
            name="registrationExpiry"
            type="date"
            defaultValue={vehicle?.registrationExpiry ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <VehicleInput
            label="Insurance Provider"
            name="insuranceProvider"
            defaultValue={vehicle?.insuranceProvider ?? ""}
          />
          <VehicleInput
            label="Insurance Expiry"
            name="insuranceExpiry"
            type="date"
            defaultValue={vehicle?.insuranceExpiry ?? ""}
          />
        </div>
        <VehicleInput
          label="Notes"
          name="notes"
          defaultValue={vehicle?.notes ?? ""}
        />
        {feedback && (
          <p
            role={feedback.error ? "alert" : "status"}
            className={`text-xs ${feedback.error ? "text-destructive" : "text-muted-foreground"}`}
          >
            {feedback.message}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            className={`${recordOutline} px-4`}
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" className="text-sm">
            {vehicle ? "Save Changes" : "Add Vehicle"}
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
