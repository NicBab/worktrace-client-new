"use client";
import { useState } from "react";
import {
  ClipboardList,
  FolderKanban,
  Hammer,
  Plus,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { OtherWorkDialog } from "@/features/my-work/components/OtherWorkDialog";
const tabs = [
  {
    label: "My Jobs",
    icon: ClipboardList,
    columns: ["Number", "Name", "Customer", "Scheduled", "Status"],
    placeholder: "Search job #, title, customer...",
  },
  {
    label: "My Projects",
    icon: FolderKanban,
    columns: ["Number", "Name", "Customer", "Ends", "Status"],
    placeholder: "Search project # or name...",
  },
  {
    label: "Other",
    icon: Hammer,
    columns: ["Date", "Work", "Category", "Location", "Hours"],
    placeholder: "Search work, customer, location...",
  },
];
export function EmployeeMyWork() {
  const locations: { id: string; name: string }[] = [];
  const locationName: string | undefined = undefined;
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [open, setOpen] = useState(false);
  const view = tabs[tab];
  return (
    <section style={{ display: "grid", gap: 16 }}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">My Work</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {tab !== 2 && locationName
              ? `Showing work at ${locationName}.`
              : "Jobs, projects, and other work you are authorized to log."}
          </p>
        </div>
        {tab === 2 && (
          <Button className="gap-2 text-sm" onClick={() => setOpen(true)}>
            <Plus className="size-4" />
            Add other work
          </Button>
        )}
      </header>
      <nav
        aria-label="My Work views"
        className="flex flex-wrap"
        style={{ gap: 8 }}
      >
        {tabs.map(({ label, icon: Icon }, i) => (
          <button
            type="button"
            key={label}
            aria-pressed={tab === i}
            onClick={() => {
              setTab(i);
              setSearch("");
              setStatus("");
            }}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${tab === i ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent"}`}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </nav>
      <div className="wt-surface overflow-hidden">
        <div
          className="flex flex-wrap items-center border-b border-border p-3"
          style={{ gap: 8 }}
        >
          <label
            className="flex min-w-0 items-center gap-2 rounded-lg border border-border px-3 py-2"
            style={{ flex: "1 1 220px" }}
          >
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <input
              aria-label="Search work"
              className="w-full min-w-0 bg-transparent text-sm outline-none"
              placeholder={view.placeholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          {tab === 0 && (
            <select
              aria-label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
              style={{ flex: "0 1 160px", maxWidth: "100%" }}
            >
              {["All statuses", "Scheduled", "In Progress", "Completed"].map(
                (s, i) => (
                  <option key={s} value={i === 0 ? "" : s}>
                    {s}
                  </option>
                ),
              )}
            </select>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm" style={{ minWidth: 540 }}>
            <thead>
              <tr className="border-b border-border">
                {view.columns.map((c) => (
                  <th
                    key={c}
                    className="whitespace-nowrap px-3 py-2 font-normal text-muted-foreground"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-12 text-center text-sm text-muted-foreground"
                >
                  {tab === 0
                    ? "Job assignments are not connected yet."
                    : tab === 1
                      ? "Project assignments are not connected yet."
                      : "Other work records are not connected yet."}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {open && (
        <OtherWorkDialog locations={locations} onClose={() => setOpen(false)} />
      )}
    </section>
  );
}
