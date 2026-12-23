import type {
  EstimateAdjustments,
  EstimateLineDraft,
  EstimateLineType,
  EstimateRecord,
  EstimateStatus,
  EstimateTotals,
} from "./estimates.types";

export const estimateStatusLabels: Record<EstimateStatus, string> = {
  draft: "Draft",
  internal_review: "Internal Review",
  approved_for_sending: "Approved for Sending",
  sent: "Sent",
  viewed: "Viewed",
  changes_requested: "Changes Requested",
  accepted: "Accepted",
  rejected: "Rejected",
  expired: "Expired",
  converted: "Converted",
  superseded: "Superseded",
};

export const estimateLineLabels: Record<EstimateLineType, string> = {
  labor: "Labor",
  material: "Material",
  equipment: "Equipment",
  subcontractor: "Subcontractor",
  travel: "Travel",
  allowance: "Allowance",
  custom: "Other",
};

export const estimateLineGroups = [
  {
    type: "labor",
    label: "Labor",
    hint: "Crew hours, technicians, supervision",
    unit: "hr",
  },
  {
    type: "material",
    label: "Parts & materials",
    hint: "Parts, consumables, material",
    unit: "each",
  },
  {
    type: "equipment",
    label: "Equipment",
    hint: "Rented or owned equipment on the job",
    unit: "day",
  },
  {
    type: "subcontractor",
    label: "Subcontractors",
    hint: "Specialty trades and vendors",
    unit: "lot",
  },
  {
    type: "travel",
    label: "Travel & expenses",
    hint: "Mobilization, per diem, freight",
    unit: "each",
  },
  {
    type: "allowance",
    label: "Contingencies & allowances",
    hint: "Contingency, allowances, alternates",
    unit: "lot",
  },
  {
    type: "custom",
    label: "Other",
    hint: "Fixed services and anything else",
    unit: "each",
  },
] as const;

export const estimateBillingMethods = [
  ["time_and_material", "Time & Material"],
  ["fixed_price", "Fixed Price"],
  ["milestone", "Milestone"],
  ["progress", "Progress Billing"],
  ["cost_plus", "Cost Plus"],
  ["not_to_exceed", "Not to Exceed"],
  ["unit_price", "Unit Price"],
  ["recurring", "Recurring"],
  ["no_charge", "No Charge"],
  ["internal", "Internal"],
] as const;

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatEstimateMoney(value: number) {
  return currency.format(value);
}

export function roundEstimateMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

function nonNegative(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.max(0, parsed) : 0;
}

export function estimateLineExtension(line: EstimateLineDraft) {
  return roundEstimateMoney(
    nonNegative(line.quantity) * nonNegative(line.unitPrice),
  );
}

export function estimateLineMargin(cost: number, price: number) {
  return price > 0 ? ((price - cost) / price) * 100 : 0;
}

export function updateEstimateLine(
  line: EstimateLineDraft,
  field:
    | "description"
    | "quantity"
    | "unit"
    | "unitCost"
    | "markupPercent"
    | "unitPrice",
  value: string,
): EstimateLineDraft {
  const next = { ...line, [field]: value };
  if (field === "unitCost" || field === "markupPercent") {
    next.unitPrice = String(
      roundEstimateMoney(
        nonNegative(next.unitCost) *
          (1 + Math.max(-100, Number(next.markupPercent) || 0) / 100),
      ),
    );
  }
  if (field === "unitPrice" && Number(next.unitCost) > 0) {
    next.markupPercent = String(
      roundEstimateMoney(
        ((nonNegative(value) - Number(next.unitCost)) / Number(next.unitCost)) *
          100,
      ),
    );
  }
  return next;
}

export function calculateEstimateTotals(
  lines: readonly EstimateLineDraft[],
  adjustments: EstimateAdjustments,
): EstimateTotals {
  const lineTotal = roundEstimateMoney(
    lines.reduce((sum, line) => sum + estimateLineExtension(line), 0),
  );
  const contingencyBase = lines.filter((line) =>
    ["labor", "material", "equipment", "subcontractor"].includes(line.type),
  );
  const contingency = roundEstimateMoney(
    (contingencyBase.reduce(
      (sum, line) => sum + estimateLineExtension(line),
      0,
    ) *
      nonNegative(adjustments.contingency)) /
      100,
  );
  const subtotal = roundEstimateMoney(lineTotal + contingency);
  const discount = Math.min(
    subtotal,
    roundEstimateMoney(nonNegative(adjustments.discount)),
  );
  const net = roundEstimateMoney(subtotal - discount);
  const taxRate = nonNegative(adjustments.taxRate);
  const tax = roundEstimateMoney((net * taxRate) / 100);
  const total = roundEstimateMoney(net + tax);
  const cost = roundEstimateMoney(
    lines.reduce(
      (sum, line) =>
        sum +
        roundEstimateMoney(
          nonNegative(line.quantity) * nonNegative(line.unitCost),
        ),
      0,
    ),
  );
  // Tax collected is not estimated revenue.
  const profit = roundEstimateMoney(net - cost);
  const margin = net > 0 ? Math.round((profit / net) * 1000) / 10 : 0;
  return {
    lineTotal,
    contingency,
    subtotal,
    discount,
    taxRate,
    tax,
    total,
    cost,
    profit,
    margin,
  };
}

export function isValidEstimateLine(line: EstimateLineDraft) {
  return (
    Boolean(line.description.trim() && line.unit.trim()) &&
    Number.isFinite(Number(line.quantity)) &&
    Number(line.quantity) > 0 &&
    [line.unitCost, line.unitPrice].every(
      (value) => Number.isFinite(Number(value)) && Number(value) >= 0,
    )
  );
}

export function filterEstimates(
  records: readonly EstimateRecord[],
  search: string,
  status: string,
) {
  const query = search.trim().toLowerCase();
  return records.filter(
    (record) =>
      (!status || record.status === status) &&
      [
        record.number,
        record.customer,
        record.title,
        record.preparedBy,
        `v${record.version}`,
        estimateStatusLabels[record.status],
      ].some((value) => value?.toLowerCase().includes(query)),
  );
}

export function canReviseEstimate(record: EstimateRecord) {
  return (
    record.immutable && !["superseded", "converted"].includes(record.status)
  );
}
