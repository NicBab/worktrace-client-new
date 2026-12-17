"use client";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Customer } from "../customer.types";
import { label } from "../customer.config";
export function displayCustomerNumber(
  value: string | null | undefined,
): string {
  const number = value?.trim();
  return !number ||
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      number,
    )
    ? "—"
    : number;
}
export const outline =
  "!bg-transparent !text-foreground border border-border !h-8 !px-3 !py-0 !text-xs hover:!bg-muted";
export function CustomerStatus({ status }: { status: Customer["status"] }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs ${status === "active" ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-500" : status === "on_hold" ? "border-amber-500/25 bg-amber-500/10 text-amber-500" : "border-border bg-muted/40 text-muted-foreground"}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status ? label(status) : "—"}
    </span>
  );
}
export function ExportCustomers({ rows }: { rows: Customer[] }) {
  function download() {
    const cell = (v: unknown) => {
      let s = String(v ?? "");
      if (/^[\s]*[=+@\-\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replaceAll('"', '""') + '"';
    };
    const csv = [
      [
        "Customer",
        "Number",
        "Type",
        "Email",
        "Phone",
        "City",
        "State",
        "Status",
      ],
      ...rows.map((r) => [
        r.name,
        displayCustomerNumber(r.customerNumber),
        r.customerTypeName,
        r.email,
        r.phone,
        r.city,
        r.stateRegion,
        r.status,
      ]),
    ]
      .map((r) => r.map(cell).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "customers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <Button
      className={outline}
      disabled={!rows.length}
      title="Export displayed customers"
      onClick={download}
    >
      <Download className="mr-1 size-3.5" />
      Export
    </Button>
  );
}
