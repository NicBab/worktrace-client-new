import { useId, useState, type InputHTMLAttributes } from "react";
import { Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type {
  ServiceCustomerOption,
  ServiceEmployeeOption,
  ServiceLocationDraft,
  ServiceLocationRecord,
} from "../service-locations.types";
import { validateServiceLocation } from "../service-locations.utils";
import { LocationEmployeeAccess } from "./LocationEmployeeAccess";

function LocationInput({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="block text-sm font-medium">{label}</span>
      <input
        {...props}
        className={`${compactField} block w-full min-w-0 placeholder:text-muted-foreground`}
      />
    </label>
  );
}

export function LocationFormDialog({
  location,
  customers,
  employees,
  onClose,
  onSubmit,
}: {
  location?: ServiceLocationRecord;
  customers: readonly ServiceCustomerOption[];
  employees: readonly ServiceEmployeeOption[];
  onClose: () => void;
  onSubmit: (draft: ServiceLocationDraft) => void;
}) {
  const id = useId();
  const [employeeIds, setEmployeeIds] = useState<readonly string[]>(
    location?.employeeIds ?? [],
  );
  const [active, setActive] = useState(location?.active ?? true);
  const [portalAccess, setPortalAccess] = useState(
    location?.portalAccess ?? true,
  );
  const [error, setError] = useState<string>();
  return (
    <FormDialog
      title={location ? "Edit Location" : "Add Location"}
      icon={
        location ? (
          <Pencil className="size-4" aria-hidden="true" />
        ) : (
          <Plus className="size-4" aria-hidden="true" />
        )
      }
      description={
        location
          ? "Update this service location and its portal access."
          : "Add a service location for this customer."
      }
      onClose={onClose}
      className="max-w-[540px]"
    >
      <form
        className="mt-5 space-y-5"
        onChange={() => setError(undefined)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const field = (name: string) => String(form.get(name) ?? "").trim();
          const draft: ServiceLocationDraft = {
            customerId: field("customerId"),
            code: field("code"),
            name: field("name"),
            addressLine1: field("addressLine1"),
            city: field("city"),
            state: field("state"),
            postal: field("postal"),
            country: field("country"),
            accessInstructions: field("accessInstructions"),
            safetyRequirements: field("safetyRequirements"),
            operatingHours: field("operatingHours"),
            emergencyContact: field("emergencyContact"),
            employeeIds,
            active,
            portalAccess,
          };
          const message = validateServiceLocation(draft, customers, employees);
          if (message) {
            setError(message);
            return;
          }
          onSubmit(draft);
        }}
      >
        <div className="space-y-1.5">
          <label
            htmlFor={`${id}-customer`}
            className="block text-sm font-medium"
          >
            Customer *
          </label>
          <SelectField
            id={`${id}-customer`}
            name="customerId"
            required
            defaultValue={location?.customerId ?? ""}
          >
            <option value="" disabled>
              Select customer
            </option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </SelectField>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <LocationInput
            label="Location code"
            name="code"
            placeholder="e.g. HOU-01"
            defaultValue={location?.code ?? ""}
          />
          <LocationInput
            label="Location name *"
            name="name"
            required
            defaultValue={location?.name ?? ""}
          />
        </div>
        <LocationInput
          label="Address line 1"
          name="addressLine1"
          defaultValue={location?.addressLine1 ?? ""}
        />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <LocationInput
            label="City"
            name="city"
            defaultValue={location?.city ?? ""}
          />
          <LocationInput
            label="State"
            name="state"
            defaultValue={location?.state ?? ""}
          />
          <LocationInput
            label="Postal"
            name="postal"
            defaultValue={location?.postal ?? ""}
          />
          <LocationInput
            label="Country"
            name="country"
            defaultValue={location?.country ?? "US"}
          />
        </div>
        {(
          [
            { name: "accessInstructions", label: "Access instructions" },
            { name: "safetyRequirements", label: "Safety requirements" },
          ] as const
        ).map(({ name, label }) => (
          <label key={name} className="block space-y-1.5">
            <span className="block text-sm font-medium">{label}</span>
            <textarea
              rows={3}
              name={name}
              defaultValue={location?.[name] ?? ""}
              className="block w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm wt-focus-ring"
            />
          </label>
        ))}
        <div className="grid gap-3 sm:grid-cols-2">
          <LocationInput
            label="Operating hours"
            name="operatingHours"
            defaultValue={location?.operatingHours ?? ""}
          />
          <LocationInput
            label="Emergency contact"
            name="emergencyContact"
            defaultValue={location?.emergencyContact ?? ""}
          />
        </div>
        <LocationEmployeeAccess
          employees={employees}
          selected={employeeIds}
          onChange={setEmployeeIds}
          active={active}
          onActiveChange={setActive}
          portalAccess={portalAccess}
          onPortalChange={setPortalAccess}
        />
        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <button
            className={`${recordOutline} h-9 px-3`}
            type="button"
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" className="h-9 px-3 text-sm">
            {location ? "Save location" : "Add location"}
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
