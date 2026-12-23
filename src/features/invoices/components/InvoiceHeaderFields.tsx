import { SelectField } from "@/components/ui/SelectField";
import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import {
  invoiceBillingLabels,
  invoiceCreateBillingMethods,
} from "../invoices.utils";

export function InvoiceHeaderFields({
  disabled,
  initialDate,
}: {
  disabled: boolean;
  initialDate: string;
}) {
  const labelClass = "block min-w-0 space-y-1.5 text-sm font-medium";
  const fieldClass = `${compactField} block w-full min-w-0`;
  return (
    <SectionCard title="Invoice Header">
      <fieldset
        disabled={disabled}
        className="grid min-w-0 gap-4 p-4 md:grid-cols-2"
      >
        <label className={labelClass}>
          <span>Customer *</span>
          <input name="customerName" required className={fieldClass} />
        </label>
        <label className={labelClass}>
          <span>Billing Method</span>
          <SelectField name="billingMethod" defaultValue="time_and_material">
            {invoiceCreateBillingMethods.map((value) => (
              <option key={value} value={value}>
                {invoiceBillingLabels[value]}
              </option>
            ))}
          </SelectField>
        </label>
        <label className={labelClass}>
          <span>Invoice Date</span>
          <input
            name="invoiceDate"
            type="date"
            defaultValue={initialDate}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          <span>Due Date</span>
          <input name="dueDate" type="date" className={fieldClass} />
        </label>
        <label className={labelClass}>
          <span>Customer PO</span>
          <input name="customerPoNumber" className={fieldClass} />
        </label>
      </fieldset>
    </SectionCard>
  );
}
