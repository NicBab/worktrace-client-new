import type { ExportableColumn } from "@/components/ui/ExportableTable";
import { formatCurrency } from "@/lib/format-currency";
import type { RateEntry, RateKind } from "./rate-books.types";
import { margin } from "./rate-books.utils";

function col(
  key: string,
  header: string,
  value: (r: RateEntry) => string | number,
  muted = false,
): ExportableColumn<RateEntry> {
  return {
    key,
    header,
    render: (r) => (
      <span className={muted ? "text-muted-foreground" : "tabular-nums"}>
        {value(r)}
      </span>
    ),
    exportValue: value,
  };
}
function money(
  key:
    | "billing"
    | "internalCost"
    | "burden"
    | "overtime"
    | "doubleTime"
    | "holiday"
    | "emergency"
    | "minimum"
    | "overage"
    | "fixedMarkup",
  header: string,
) {
  return col(key, header, (r) => formatCurrency(r[key]));
}
function name(
  header: string,
  sub: (r: RateEntry) => string = () => "",
): ExportableColumn<RateEntry> {
  return {
    key: "name",
    header,
    render: (r) => (
      <div>
        <p className="font-medium">{r.name || "All items"}</p>
        {sub(r) && (
          <p className="mt-1 text-xs text-muted-foreground">{sub(r)}</p>
        )}
      </div>
    ),
    exportValue: (r) =>
      [r.name || "All items", sub(r)].filter(Boolean).join(" · "),
  };
}
const mark = col("markup", "Markup", (r) => `${r.markup}%`);
const marginColumn = col("margin", "Margin", margin);
export const rateColumns: Record<RateKind, ExportableColumn<RateEntry>[]> = {
  labor: [
    name("Classification"),
    money("billing", "Regular billing"),
    money("internalCost", "Internal cost"),
    money("burden", "Burden"),
    money("overtime", "Overtime"),
    money("doubleTime", "Double time"),
    money("holiday", "Holiday"),
    money("emergency", "Emergency"),
    marginColumn,
  ],
  equipment: [
    name("Equipment", (r) => r.category || r.unitNumber),
    col(
      "unit",
      "Unit",
      (r) => r.unit.charAt(0).toUpperCase() + r.unit.slice(1),
    ),
    money("billing", "Billing rate"),
    money("internalCost", "Internal cost"),
    money("minimum", "Minimum"),
    money("overage", "Overage"),
    marginColumn,
  ],
  travel: [
    name("Charge"),
    col("unit", "Unit", (r) => r.unit, true),
    money("billing", "Billing rate"),
    money("internalCost", "Internal cost"),
    mark,
    marginColumn,
  ],
  materials: [
    col("materialType", "Type", (r) => r.materialType),
    name("Item / category", (r) => r.category || "All items"),
    col("pricingMethod", "Pricing method", (r) => r.pricingMethod, true),
    mark,
    money("fixedMarkup", "Fixed markup"),
    col("fixedPrice", "Fixed price", (r) =>
      r.pricingMethod === "Fixed unit price" || r.fixedPrice
        ? formatCurrency(r.fixedPrice)
        : "—",
    ),
  ],
};
