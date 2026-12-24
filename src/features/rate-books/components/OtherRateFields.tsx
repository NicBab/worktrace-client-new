import { SelectField } from "@/components/ui/SelectField";
import { SettingsField } from "@/components/ui/SettingsField";
import type { AssetOption } from "../rate-books.types";
import {
  ChoiceField,
  NumberField,
  TextField,
  type RateFieldsProps,
} from "./RateFormFields";

export function EquipmentRateFields(
  props: RateFieldsProps & { assets: AssetOption[] },
) {
  return (
    <>
      <SettingsField label="Asset">
        <SelectField
          aria-label="Asset"
          value={props.value.assetId}
          onChange={(e) => {
            const asset = props.assets.find((a) => a.id === e.target.value);
            props.update("assetId", e.target.value);
            if (asset) {
              props.update("name", asset.name);
              props.update("category", asset.category);
              props.update("unitNumber", asset.unitNumber);
            }
          }}
        >
          <option value="">Not linked to an asset</option>
          {props.assets.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </SelectField>
      </SettingsField>
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          {...props}
          field="name"
          label="Equipment name *"
          placeholder="45' bucket truck"
          required
        />
        <TextField {...props} field="unitNumber" label="Unit number" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <ChoiceField
          {...props}
          field="unit"
          label="Billing unit"
          choices={["hour", "day", "mile", "week", "flat_charge"]}
        />
        <NumberField {...props} field="billing" label="Billing rate" />
        <NumberField {...props} field="internalCost" label="Internal cost" />
        <NumberField {...props} field="minimum" label="Minimum charge" />
        <NumberField {...props} field="includedUsage" label="Included usage" />
        <NumberField {...props} field="overage" label="Overage rate" />
      </div>
    </>
  );
}
const travelUnits = {
  Mileage: "mile",
  Lodging: "night",
  Mobilization: "flat_charge",
  "Per diem": "day",
  "Travel time": "hour",
  Other: "unit",
};
export function TravelRateFields(props: RateFieldsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <SettingsField label="Charge type">
        <SelectField
          aria-label="Charge type"
          value={props.value.name}
          onChange={(e) => {
            props.update("name", e.target.value);
            props.update(
              "unit",
              travelUnits[e.target.value as keyof typeof travelUnits],
            );
          }}
        >
          {Object.keys(travelUnits).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </SelectField>
      </SettingsField>
      <TextField {...props} field="unit" label="Unit" required />
      <NumberField {...props} field="billing" label="Billing rate" />
      <NumberField {...props} field="internalCost" label="Internal cost" />
      <NumberField {...props} field="markup" label="Markup %" />
    </div>
  );
}
export function MaterialRateFields(props: RateFieldsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ChoiceField
        {...props}
        field="materialType"
        label="Applies to"
        choices={["Material", "Subcontractor", "Service"]}
      />
      <ChoiceField
        {...props}
        field="pricingMethod"
        label="Pricing method"
        choices={[
          "Average cost + markup",
          "Actual cost + markup",
          "Fixed unit price",
          "Fixed markup",
        ]}
      />
      <TextField
        {...props}
        field="name"
        label="Item name"
        placeholder="Conduit, rigid, 3/4 in"
      />
      <TextField
        {...props}
        field="category"
        label="Category"
        placeholder="Electrical"
      />
      <NumberField {...props} field="markup" label="Markup %" />
      <NumberField {...props} field="fixedMarkup" label="Fixed markup $" />
      <NumberField {...props} field="fixedPrice" label="Fixed unit price" />
    </div>
  );
}
