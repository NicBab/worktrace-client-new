"use client";
import { useState } from "react";
import { ClipboardList, X } from "lucide-react";
import { priorities, type WorkOrder } from "../work-orders.types";
const field =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm";
export function WorkOrderForm({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (w: WorkOrder) => void;
}) {
  const [unscheduled, setUnscheduled] = useState(false);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <form
        role="dialog"
        aria-modal="true"
        aria-label="New Work Order"
        className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto rounded-xl border border-border bg-card"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const get = (k: string) => String(f.get(k) ?? "");
          onCreate({
            id: crypto.randomUUID(),
            workOrderNumber: "",
            title: get("title"),
            customerName: get("customer"),
            siteName: get("site"),
            description: get("description"),
            priority: get("priority") as WorkOrder["priority"],
            status: unscheduled || !get("date") ? "unscheduled" : "scheduled",
            scheduledStartAt:
              unscheduled || !get("date")
                ? ""
                : `${get("date")}T${get("time") || "08:00"}`,
            assignedCrewName: get("crew"),
            updated_date: new Date().toISOString(),
            assignedMemberIds: [],
          });
        }}
      >
        <header className="flex items-center justify-between border-b border-border p-4">
          <div className="flex items-center gap-2">
            <ClipboardList className="size-5 text-primary" />
            <h2 className="font-semibold">New Work Order</h2>
          </div>
          <button type="button" aria-label="Close" onClick={onClose}>
            <X className="size-4" />
          </button>
        </header>
        <div className="space-y-5 p-5">
          <p className="text-xs text-muted-foreground">
            UI preview — records are temporary and are not saved to the server.
          </p>
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground">
              Customer & Site
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Customer", "Site", "Project", "Customer Contact"].map((l) => (
                <label key={l} className="space-y-1 text-xs">
                  {l}
                  <input name={l.toLowerCase()} className={field} />
                </label>
              ))}
            </div>
          </section>
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground">
              Work Order Details
            </h3>
            <label className="block space-y-1 text-xs">
              Title
              <input required name="title" className={field} />
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1 text-xs">
                Priority
                <select name="priority" defaultValue="normal" className={field}>
                  {Object.entries(priorities).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1 text-xs">
                Request Source
                <select className={field}>
                  {[
                    "Phone",
                    "Email",
                    "Customer Portal",
                    "Internal",
                    "Recurring",
                    "Emergency Call",
                    "API / Integration",
                  ].map((v) => (
                    <option key={v}>{v}</option>
                  ))}
                </select>
              </label>
            </div>
            {[
              "Description",
              "Scope",
              "Internal Instructions",
              "Customer Instructions",
            ].map((l) => (
              <label key={l} className="block space-y-1 text-xs">
                {l}
                <textarea name={l.toLowerCase()} className={field} rows={2} />
              </label>
            ))}
          </section>
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground">
              Schedule
            </h3>
            <label className="flex gap-2 text-sm">
              <input
                type="checkbox"
                checked={unscheduled}
                onChange={(e) => setUnscheduled(e.target.checked)}
              />
              Unscheduled
            </label>
            {!unscheduled && (
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1 text-xs">
                  Scheduled Date
                  <input name="date" type="date" className={field} />
                </label>
                <label className="space-y-1 text-xs">
                  Start Time
                  <input name="time" type="time" className={field} />
                </label>
              </div>
            )}
          </section>
          <section className="space-y-3">
            <h3 className="text-xs font-semibold uppercase text-muted-foreground">
              Assignment
            </h3>
            <label className="block space-y-1 text-xs">
              Crew
              <input name="crew" className={field} />
            </label>
          </section>
        </div>
        <footer className="flex justify-end gap-2 border-t border-border p-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-border px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">
            Create Work Order
          </button>
        </footer>
      </form>
    </div>
  );
}
