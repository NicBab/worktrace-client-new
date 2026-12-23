import { useState } from "react";
import { SelectField } from "@/components/ui/SelectField";
import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import type { EstimateCustomerOption } from "../estimates.types";
import { estimateBillingMethods } from "../estimates.utils";

export function EstimateCustomerJobFields({
  customers,
  disabled,
  initialDate,
}: {
  customers: readonly EstimateCustomerOption[];
  disabled: boolean;
  initialDate: string;
}) {
  const [customerId, setCustomerId] = useState("");
  const customer = customers.find((option) => option.id === customerId);
  const labelClass = "block min-w-0 space-y-1.5 text-xs font-medium";
  const inputClass = `${compactField} block w-full min-w-0`;
  return (
    <SectionCard title="Customer & job">
      <fieldset
        disabled={disabled}
        className="grid min-w-0 gap-4 p-4 md:grid-cols-3"
      >
        <label className={labelClass}>
          <span>Customer *</span>
          <SelectField
            name="customer"
            value={customerId}
            onChange={(event) => setCustomerId(event.target.value)}
            required
          >
            <option value="" disabled>
              Select customer
            </option>
            {customers.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </label>
        <label className={labelClass}>
          <span>Location</span>
          <SelectField
            key={`site-${customerId}`}
            name="site"
            disabled={!customer || !customer.locations.length}
            defaultValue=""
          >
            <option value="">
              {!customer
                ? "Select a customer first"
                : customer.locations.length
                  ? "Select location"
                  : "No locations available"}
            </option>
            {customer?.locations.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </label>
        <label className={labelClass}>
          <span>Project</span>
          <SelectField
            key={`project-${customerId}`}
            name="project"
            disabled={!customer}
            defaultValue=""
          >
            <option value="">Standalone</option>
            {customer?.projects.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </label>
        <label className={`${labelClass} md:col-span-2`}>
          <span>Title *</span>
          <input
            name="title"
            required
            placeholder="Project / opportunity title"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span>Billing method</span>
          <SelectField name="billingMethod" defaultValue="time_and_material">
            {estimateBillingMethods.map(([value, label]) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </SelectField>
        </label>
        <label className={labelClass}>
          <span>Issue date</span>
          <input
            type="date"
            name="issueDate"
            defaultValue={initialDate}
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span>Expiration date</span>
          <input type="date" name="expirationDate" className={inputClass} />
        </label>
        <label className={labelClass}>
          <span>Customer PO number</span>
          <input name="customerPoNumber" className={inputClass} />
        </label>
        <label className={labelClass}>
          <span>Prepared by</span>
          <input
            name="preparedBy"
            placeholder="Estimator"
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span>Salesperson</span>
          <input
            name="salesperson"
            placeholder="Salesperson"
            className={inputClass}
          />
        </label>
      </fieldset>
    </SectionCard>
  );
}
