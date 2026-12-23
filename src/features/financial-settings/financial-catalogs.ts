import type { ExportableColumn } from "@/components/ui/ExportableTable";
import { formatCurrency } from "@/lib/format-currency";
import type {
  CatalogRow,
  CostCode,
  LaborClass,
  PaymentTerm,
  TaxCategory,
} from "./financial-settings.types";

export interface CatalogField<T> {
  key: string;
  label: string;
  value: (row: T) => string | number | boolean;
  placeholder?: string;
  defaultValue?: string | number;
  type?: "number" | "checkbox";
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  editOnly?: boolean;
}

export interface CatalogDefinition<T extends CatalogRow> {
  title: string;
  description?: string;
  singular: string;
  filename: string;
  fields: readonly CatalogField<T>[];
  columns: readonly ExportableColumn<T>[];
  read: (form: FormData, id: string) => T;
  afterSave?: (rows: readonly T[], row: T) => readonly T[];
}

function readText(form: FormData, key: string, required = false) {
  const value = String(form.get(key) ?? "").trim();
  if (required && !value) throw new Error("Complete the required fields.");
  return value;
}
function readNumber(form: FormData, key: string, max: number, integer = false) {
  const raw = readText(form, key, true);
  const n = Number(raw);
  if (
    !Number.isFinite(n) ||
    n < 0 ||
    n > max ||
    (integer && !Number.isInteger(n))
  )
    throw new Error("Enter a valid nonnegative number.");
  return n;
}
function baseFields<T extends CatalogRow>(
  codePlaceholder?: string,
  namePlaceholder?: string,
): [CatalogField<T>, CatalogField<T>] {
  return [
    {
      key: "code",
      label: "Code",
      value: (row) => row.code,
      placeholder: codePlaceholder,
      required: true,
    },
    {
      key: "name",
      label: "Name",
      value: (row) => row.name,
      placeholder: namePlaceholder,
      required: true,
    },
  ];
}
function baseColumns<T extends CatalogRow>(): [
  ExportableColumn<T>,
  ExportableColumn<T>,
] {
  return [
    {
      key: "code",
      header: "Code",
      render: (row) => row.code,
      exportValue: (row) => row.code,
    },
    {
      key: "name",
      header: "Name",
      render: (row) => row.name,
      exportValue: (row) => row.name,
    },
  ];
}
function identity(form: FormData) {
  return {
    code: readText(form, "code", true),
    name: readText(form, "name", true),
  };
}

export const costCodeCatalog: CatalogDefinition<CostCode> = {
  title: "Cost Codes",
  description:
    "The amount entered here is what the DLR and rate books charge for this cost code.",
  singular: "cost code",
  filename: "cost-codes.csv",
  fields: [
    ...baseFields<CostCode>("03-100", "Travel"),
    {
      key: "category",
      label: "Category",
      value: (row) => row.category,
      placeholder: "Labor",
    },
    {
      key: "amount",
      label: "Amount ($)",
      type: "number",
      value: (row) => row.amount,
      placeholder: "0.00",
      min: 0,
      max: 1000000000,
      step: 0.01,
    },
    {
      key: "billable",
      label: "Billable",
      type: "checkbox",
      value: (row) => row.billable,
      editOnly: true,
    },
  ],
  columns: [
    ...baseColumns<CostCode>(),
    {
      key: "category",
      header: "Category",
      render: (row) => row.category || "—",
      exportValue: (row) => row.category,
    },
    {
      key: "amount",
      header: "Amount",
      className: "text-right! tabular-nums",
      render: (row) => formatCurrency(row.amount),
      exportValue: (row) => row.amount,
    },
    {
      key: "billable",
      header: "Billable",
      render: (row) => (row.billable ? "✓" : "—"),
      exportValue: (row) => (row.billable ? "Yes" : "No"),
    },
  ],
  read: (form, id) => ({
    id,
    ...identity(form),
    category: readText(form, "category"),
    amount: readText(form, "amount")
      ? readNumber(form, "amount", 1000000000)
      : 0,
    billable: form.has("editing") ? form.has("billable") : true,
  }),
};

const [taxCode, taxName] = baseFields<TaxCategory>("ST", "Sales tax");
const [taxCodeColumn, taxNameColumn] = baseColumns<TaxCategory>();
export const taxCategoryCatalog: CatalogDefinition<TaxCategory> = {
  title: "Tax Categories",
  description: "Tax rates applied to billable lines.",
  singular: "tax category",
  filename: "tax-categories.csv",
  fields: [
    taxName,
    { ...taxCode, required: false },
    {
      key: "rate",
      label: "Default Rate %",
      type: "number",
      value: (row) => row.rate,
      defaultValue: 0,
      min: 0,
      max: 100,
      step: 0.01,
      required: true,
    },
  ],
  columns: [
    taxNameColumn,
    taxCodeColumn,
    {
      key: "rate",
      header: "Default Rate %",
      className: "text-right! tabular-nums",
      render: (row) => row.rate,
      exportValue: (row) => row.rate,
    },
  ],
  read: (form, id) => ({
    id,
    name: readText(form, "name", true),
    code: readText(form, "code"),
    rate: readNumber(form, "rate", 100),
  }),
};
export const laborClassCatalog: CatalogDefinition<LaborClass> = {
  title: "Labor Classifications",
  description: "Pay tiers used on rate books and estimates.",
  singular: "labor classification",
  filename: "labor-classes.csv",
  fields: [
    ...baseFields<LaborClass>("TECH2", "Technician II"),
    {
      key: "description",
      label: "Description",
      value: (row) => row.description,
      placeholder: "Journeyman technician",
    },
  ],
  columns: [
    ...baseColumns<LaborClass>(),
    {
      key: "description",
      header: "Description",
      render: (row) => row.description || "—",
      exportValue: (row) => row.description,
    },
  ],
  read: (form, id) => ({
    id,
    ...identity(form),
    description: readText(form, "description"),
  }),
};
const [termCode, termName] = baseFields<PaymentTerm>();
const [termCodeColumn, termNameColumn] = baseColumns<PaymentTerm>();
export const paymentTermCatalog: CatalogDefinition<PaymentTerm> = {
  title: "Payment Terms",
  singular: "payment term",
  filename: "payment-terms.csv",
  fields: [
    termName,
    { ...termCode, required: false },
    {
      key: "dueDays",
      label: "Due Days",
      type: "number",
      value: (row) => row.dueDays,
      defaultValue: 30,
      min: 0,
      max: 36500,
      step: 1,
      required: true,
    },
    {
      key: "discountPercent",
      label: "Discount %",
      type: "number",
      value: (row) => row.discountPercent,
      defaultValue: 0,
      min: 0,
      max: 100,
      step: 0.01,
      required: true,
    },
    {
      key: "isDefault",
      label: "Default",
      type: "checkbox",
      value: (row) => row.isDefault,
      editOnly: true,
    },
  ],
  columns: [
    termNameColumn,
    termCodeColumn,
    {
      key: "dueDays",
      header: "Due Days",
      className: "text-right! tabular-nums",
      render: (row) => row.dueDays,
      exportValue: (row) => row.dueDays,
    },
    {
      key: "discountPercent",
      header: "Discount %",
      className: "text-right! tabular-nums",
      render: (row) => row.discountPercent,
      exportValue: (row) => row.discountPercent,
    },
    {
      key: "isDefault",
      header: "Default",
      render: (row) => (row.isDefault ? "✓" : "—"),
      exportValue: (row) => (row.isDefault ? "Yes" : "No"),
    },
  ],
  read: (form, id) => ({
    id,
    name: readText(form, "name", true),
    code: readText(form, "code"),
    dueDays: readNumber(form, "dueDays", 36500, true),
    discountPercent: readNumber(form, "discountPercent", 100),
    isDefault: form.has("isDefault"),
  }),
  afterSave: (rows, row) =>
    row.isDefault
      ? rows.map((item) =>
          item.id === row.id ? item : { ...item, isDefault: false },
        )
      : rows,
};
