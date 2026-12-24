import { formatCurrency } from "@/lib/format-currency";
import { NumberField, TextField, type RateFieldsProps } from "./RateFormFields";
export function LaborRateFields(props: RateFieldsProps) {
  return (
    <>
      <TextField
        {...props}
        field="name"
        label="Labor classification *"
        placeholder="Instrumentation technician"
        required
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <NumberField {...props} field="billing" label="Regular billing /hr" />
        <NumberField {...props} field="overtime" label="Overtime billing /hr" />
        <NumberField {...props} field="doubleTime" label="Double time /hr" />
        <NumberField {...props} field="holiday" label="Holiday /hr" />
        <NumberField
          {...props}
          field="emergency"
          label="Emergency callout /hr"
        />
        <NumberField {...props} field="travel" label="Travel /hr" />
        <NumberField {...props} field="standby" label="Standby /hr" />
        <NumberField {...props} field="minimum" label="Minimum hours" />
      </div>
      <section className="space-y-3 rounded-lg border border-border p-3">
        <h3 className="text-xs uppercase text-muted-foreground">
          Internal cost (never shown to the customer)
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NumberField {...props} field="internalCost" label="Wage cost /hr" />
          <NumberField
            {...props}
            field="overtimeCost"
            label="Overtime cost /hr"
          />
          <NumberField
            {...props}
            field="doubleTimeCost"
            label="Double time cost /hr"
          />
          <NumberField {...props} field="burden" label="Burden /hr" />
          <p className="self-end pb-2 text-xs text-muted-foreground sm:col-span-2">
            Fully burdened:{" "}
            <span className="text-foreground">
              {formatCurrency(props.value.internalCost + props.value.burden)}/hr
            </span>
          </p>
        </div>
      </section>
    </>
  );
}
