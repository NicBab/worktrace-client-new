"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Save, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline } from "@/components/ui/RecordPanel";
import type {
  EstimateAdjustments,
  EstimateCustomerOption,
  EstimateLineDraft,
  EstimateLineType,
} from "../estimates.types";
import {
  calculateEstimateTotals,
  isValidEstimateLine,
} from "../estimates.utils";
import { EstimateCustomerJobFields } from "./EstimateCustomerJobFields";
import { EstimateLinesEditor } from "./EstimateLinesEditor";
import { EstimateCreateTotals } from "./EstimateCreateTotals";
import { EstimateScopeTerms } from "./EstimateScopeTerms";

export function EstimateCreate({
  customers = [],
  preview = false,
  initialDate = "",
}: {
  customers?: readonly EstimateCustomerOption[];
  preview?: boolean;
  initialDate?: string;
}) {
  const router = useRouter();
  const [lines, setLines] = useState<EstimateLineDraft[]>([]);
  const [adjustments, setAdjustments] = useState<EstimateAdjustments>({
    contingency: "",
    discount: "",
    taxRate: "",
  });
  const [notice, setNotice] = useState("");
  const nextId = useRef(0);
  const totals = calculateEstimateTotals(lines, adjustments);
  function addLine(type: EstimateLineType, unit: string) {
    const line: EstimateLineDraft = {
      id: `line-${nextId.current++}`,
      type,
      unit,
      description: "",
      quantity: "1",
      unitCost: "",
      markupPercent: "",
      unitPrice: "",
    };
    setLines((previous) => [...previous, line]);
    setNotice("");
  }

  return (
    <section className="space-y-4">
      <PageHeader
        title="New Estimate"
        description="Build a quote with labor, parts, equipment, and contingencies."
        breadcrumbs={["Estimates", "New"]}
        icon={<FileText className="size-4" />}
        onBack={() => router.push("/financial/estimates")}
      />
      <p role="status" className="text-xs text-muted-foreground">
        {preview
          ? "Development preview · sample records only. Changes are not saved."
          : "Estimate data is not connected yet."}
      </p>
      <form
        className="space-y-4"
        onChange={() => setNotice("")}
        onSubmit={(event) => {
          event.preventDefault();
          if (!preview) return;
          const data = new FormData(event.currentTarget);
          const customer = customers.find(
            ({ id }) => id === data.get("customer"),
          );
          if (!customer || !String(data.get("title") ?? "").trim()) {
            setNotice("Customer and title are required.");
            return;
          }
          const issue = String(data.get("issueDate") ?? "");
          const expiry = String(data.get("expirationDate") ?? "");
          if (issue && expiry && expiry < issue) {
            setNotice("Expiration date must not precede the issue date.");
            return;
          }
          if (lines.some((line) => !isValidEstimateLine(line))) {
            setNotice("Complete or remove invalid line items.");
            return;
          }
          if (Number(adjustments.discount) > totals.subtotal) {
            setNotice("Discount cannot exceed the subtotal.");
            return;
          }
          setNotice("Development preview — no estimate has been created.");
        }}
      >
        <EstimateCustomerJobFields
          customers={customers}
          disabled={!preview}
          initialDate={initialDate}
        />
        <EstimateLinesEditor
          lines={lines}
          disabled={!preview}
          onAdd={addLine}
          onChange={(line) => {
            setLines((previous) =>
              previous.map((item) => (item.id === line.id ? line : item)),
            );
            setNotice("");
          }}
          onRemove={(id) => {
            setLines((previous) => previous.filter((item) => item.id !== id));
            setNotice("");
          }}
        />
        <EstimateCreateTotals
          disabled={!preview}
          adjustments={adjustments}
          totals={totals}
          onChange={(key, value) => {
            setAdjustments((previous) => ({ ...previous, [key]: value }));
            setNotice("");
          }}
        />
        <EstimateScopeTerms disabled={!preview} />
        {notice && (
          <p role="status" className="text-right text-xs text-muted-foreground">
            {notice}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <Link href="/financial/estimates" className={recordOutline}>
            <X className="size-4" /> Cancel
          </Link>
          <Button type="submit" className="gap-2 text-sm" disabled={!preview}>
            <Save className="size-4" /> Create Estimate
          </Button>
        </footer>
      </form>
    </section>
  );
}
