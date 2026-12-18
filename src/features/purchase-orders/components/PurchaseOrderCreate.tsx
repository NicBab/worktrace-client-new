"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import type { PurchaseOrderAssignment, PurchaseOrderFormOptions, PurchaseOrderLineDraft } from "../purchase-orders.types";
import { isValidDraftLine } from "../purchase-orders.utils";
import { PurchaseOrderJobAssignment } from "./PurchaseOrderJobAssignment";
import { PurchaseOrderDraftLines } from "./PurchaseOrderDraftLines";

const emptyOptions: PurchaseOrderFormOptions = { jobs: [], vendors: [], warehouses: [], items: [] };

export function PurchaseOrderCreate({ options = emptyOptions, preview = false }: {
  options?: PurchaseOrderFormOptions;
  preview?: boolean;
}) {
  const router = useRouter();
  const [mode, setMode] = useState<PurchaseOrderAssignment>("workOrder");
  const [jobId, setJobId] = useState("");
  const [lines, setLines] = useState<PurchaseOrderLineDraft[]>([]);
  const [status, setStatus] = useState("");
  const nextId = useRef(0);
  return (
    <section className="space-y-6">
      <PageHeader
        title="New Purchase Order"
        description="Create a draft PO tied to a job number or a general company expense."
        breadcrumbs={["Purchase Orders", "New"]}
        icon={<ClipboardList className="size-4" />}
        onBack={() => router.push("/purchase-orders")}
        actions={<Link href="/purchase-orders" className={recordOutline}><ArrowLeft className="size-4" /> Cancel</Link>}
      />
      <p className="text-xs text-muted-foreground" role="status">
        {preview ? "Development preview · sample records only. Changes are not saved." : "Purchase order data is not connected yet."}
      </p>
      <form className="space-y-5" onChange={() => setStatus("")} onSubmit={(event) => {
        event.preventDefault();
        if (!preview) return;
        const data = new FormData(event.currentTarget);
        if (mode !== "general" && !options.jobs.some((job) => job.id === jobId && job.kind === mode)) {
          setStatus("Select a job or choose General expense.");
          return;
        }
        if (!options.vendors.some((vendor) => vendor.id === data.get("vendor"))) {
          setStatus("Select a vendor.");
          return;
        }
        if (!lines.length || lines.some((line) => !isValidDraftLine(line) || !options.items.some((item) => item.id === line.itemId))) {
          setStatus("Add at least one valid line item.");
          return;
        }
        setStatus("Development preview — no draft purchase order has been created.");
      }}>
        <PurchaseOrderJobAssignment
          mode={mode}
          jobId={jobId}
          jobs={options.jobs}
          disabled={!preview}
          onMode={(next) => { setMode(next); setJobId(""); setStatus(""); }}
          onJob={(id) => { setJobId(id); setStatus(""); }}
        />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 [&>section]:h-full">
            <SectionCard title="Vendor & Warehouse">
              <div className="grid gap-3 p-4 sm:grid-cols-2">
                <label className="block min-w-0 space-y-2">
                  <span className="block text-sm font-medium">Vendor *</span>
                  <SelectField name="vendor" defaultValue="" required disabled={!preview}>
                    <option value="" disabled>Select vendor</option>
                    {options.vendors.map((vendor) => <option key={vendor.id} value={vendor.id}>{vendor.label}</option>)}
                  </SelectField>
                </label>
                <label className="block min-w-0 space-y-2">
                  <span className="block text-sm font-medium">Warehouse</span>
                  <SelectField name="warehouse" defaultValue="" disabled={!preview}>
                    <option value="">Select warehouse</option>
                    {options.warehouses.map((warehouse) => <option key={warehouse.id} value={warehouse.id}>{warehouse.label}</option>)}
                  </SelectField>
                </label>
              </div>
            </SectionCard>
          </div>
          <SectionCard title="Details">
            <div className="space-y-4 p-4">
              <label className="block min-w-0 space-y-2">
                <span className="block text-sm font-medium">Expected Date</span>
                <input
                  type="date"
                  name="expectedDate"
                  disabled={!preview}
                  className={`${compactField} block w-full min-w-0`}
                />
              </label>
              <label className="block min-w-0 space-y-2">
                <span className="block text-sm font-medium">Shipping Method</span>
                <input
                  name="shippingMethod"
                  placeholder="Ground, Freight..."
                  disabled={!preview}
                  className={`${compactField} w-full`}
                />
              </label>
            </div>
          </SectionCard>
        </div>
        <PurchaseOrderDraftLines lines={lines} items={options.items} disabled={!preview} onAdd={() => {
          const line = { id: nextId.current++, itemId: "", quantity: "1", unitCost: "0" };
          setLines((previous) => [...previous, line]); setStatus("");
        }} onChange={(line) => {
          setLines((previous) => previous.map((record) => record.id === line.id ? line : record));
          setStatus("");
        }} onRemove={(id) => { setLines((previous) => previous.filter((line) => line.id !== id)); setStatus(""); }} />
        <SectionCard title="Additional Info">
          <div className="space-y-4 p-4">
            <label className="block space-y-2">
              <span className="block text-sm font-medium">Payment Terms</span>
              <input
                name="paymentTerms"
                placeholder="Net 30, Net 60..."
                disabled={!preview}
                className={`${compactField} w-full`}
              />
            </label>
            <label className="block space-y-2">
              <span className="block text-sm font-medium">Notes</span>
              <textarea
                name="notes"
                rows={3}
                disabled={!preview}
                className="wt-focus-ring block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </label>
          </div>
        </SectionCard>
        {status && <p className="text-right text-xs text-muted-foreground" role="status">{status}</p>}
        <footer className="flex flex-wrap justify-end gap-2">
          <Link href="/purchase-orders" className={recordOutline}>Cancel</Link>
          <Button type="submit" className="text-sm" disabled={!preview}>Create Draft PO</Button>
        </footer>
      </form>
    </section>
  );
}
