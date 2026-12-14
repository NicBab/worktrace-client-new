"use client";
import { useState } from "react";
import { FileText, ShieldCheck } from "lucide-react";
export function PortalReports() {
  const [tab, setTab] = useState<"labor" | "safety">("labor");
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Reporting</h1>
      <p className="text-sm text-muted-foreground">
        Daily labor and job safety reports for this customer.
      </p>
      <div className="wt-surface">
        <div className="flex flex-wrap gap-2 border-b border-border p-3">
          {(
            [
              { id: "labor", label: "Daily Labor Reports", icon: FileText },
              { id: "safety", label: "Job Safety Reports", icon: ShieldCheck },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={tab === id}
              onClick={() => setTab(id)}
              className={`flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm ${tab === id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent"}`}
            >
              <Icon className="size-4" />
              {label}
            </button>
          ))}
        </div>
        <p className="p-8 text-center text-sm text-muted-foreground">
          {tab === "labor" ? "Daily labor reporting" : "Job safety reporting"}{" "}
          is not connected yet.
        </p>
      </div>
    </section>
  );
}
