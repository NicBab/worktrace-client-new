"use client";
import { useState } from "react";
import { FileText, ShieldCheck, Clock } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
const views = [
  { label: "Daily Labor Reports", icon: FileText, columns: ["Report", "Job", "Work date", "Hours", "Status"], action: "New labor report" },
  { label: "Safety Reports", icon: ShieldCheck, columns: ["Report", "Job", "Work date", "Risk", "Status"], action: "New safety report" },
  { label: "Timesheets", icon: Clock, columns: ["Timesheet", "Pay period", "Paid hours", "Status"], action: "New timesheet" },
];
export function EmployeeReports() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];
  return <section className="space-y-4">
    <header className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="text-xl font-semibold">My Reports</h1><p className="text-sm text-muted-foreground">Daily labor reports, safety reports, and weekly timesheets.</p></div><button disabled title="Available when the business module is connected" className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground opacity-50">{view.action}</button></header>
    <div className="flex flex-wrap gap-2" aria-label="Report views">{views.map(({label,icon: Icon},i)=><button key={label} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} className={`flex h-9 items-center gap-2 rounded-lg border px-3 text-sm ${selected===i ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}><Icon className="size-4"/>{label}</button>)}</div>
    <SectionCard title={view.label}><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-border">{view.columns.map(col=><th key={col} scope="col" className="whitespace-nowrap px-3 py-2 text-left text-xs font-medium text-muted-foreground">{col}</th>)}</tr></thead><tbody><tr><td colSpan={view.columns.length} className="px-4 py-10 text-center text-sm text-muted-foreground">Records will be available when this module is connected.</td></tr></tbody></table></div></SectionCard>
  </section>;
}
