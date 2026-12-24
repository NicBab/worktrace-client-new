import type { RateBook, RateEntry, RateKind } from "./rate-books.types";
import { dateKey, formatDateLabel } from "@/lib/date";

export function blankRate(
  kind: RateKind,
  id: string,
  effectiveFrom = "",
): RateEntry {
  return {
    id,
    kind,
    name: kind === "travel" ? "Mileage" : "",
    unit: kind === "travel" ? "mile" : "hour",
    category: "",
    assetId: "",
    unitNumber: "",
    billing: 0,
    internalCost: 0,
    burden: 0,
    overtime: 0,
    doubleTime: 0,
    holiday: 0,
    emergency: 0,
    travel: 0,
    standby: 0,
    minimum: 0,
    overtimeCost: 0,
    doubleTimeCost: 0,
    includedUsage: 0,
    overage: 0,
    markup: 0,
    fixedMarkup: 0,
    fixedPrice: 0,
    materialType: "Material",
    pricingMethod: "Average cost + markup",
    effectiveFrom,
    effectiveTo: "",
    active: true,
  };
}
export function blankBook(id: string): RateBook {
  return {
    id,
    name: "",
    description: "",
    assignment: "Company default",
    targetId: "",
    targetName: "All customers",
    customerName: "All customers",
    status: "Draft",
    version: 1,
    lineageId: id,
    effectiveFrom: "",
    effectiveTo: "",
    active: true,
    rates: [],
  };
}
export function margin(rate: RateEntry): string {
  if (rate.billing <= 0) return "—";
  return (
    (
      ((rate.billing -
        rate.internalCost -
        (rate.kind === "labor" ? rate.burden : 0)) /
        rate.billing) *
      100
    ).toFixed(1) + "%"
  );
}
export function effectiveWindow(book: RateBook): string {
  return `${book.effectiveFrom ? formatDateLabel(book.effectiveFrom) : "Open"} → ${book.effectiveTo ? formatDateLabel(book.effectiveTo) : "Open"}`;
}
export function invalidWindow(start: string, end: string) {
  return Boolean(start && end && start > end);
}
export function copyVersion(book: RateBook, books: RateBook[]): RateBook {
  const version =
    Math.max(
      book.version,
      ...books
        .filter((b) => b.lineageId === book.lineageId)
        .map((b) => b.version),
    ) + 1;
  return {
    ...book,
    id: crypto.randomUUID(),
    version,
    name: `${book.name.replace(/ v\d+$/, "")} v${version}`,
    replacesName: book.name,
    status: "Draft",
    active: true,
    effectiveFrom: dateKey(new Date()),
    effectiveTo: "",
    rates: book.rates.map((rate) => ({ ...rate, id: crypto.randomUUID() })),
  };
}
