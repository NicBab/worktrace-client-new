import {
  ClipboardList,
  FolderKanban,
  FileText,
  Receipt,
  CheckSquare,
  FolderOpen,
} from "lucide-react";
import type { PortalProfile } from "../portal.types";
import type { PortalSection } from "../portal.config";
const metrics = [
  { label: "Active Work Orders", icon: ClipboardList, color: "text-blue-400" },
  { label: "Active Projects", icon: FolderKanban, color: "text-purple-400" },
  { label: "Pending Estimates", icon: FileText, color: "text-amber-400" },
  { label: "Pending Approvals", icon: CheckSquare, color: "text-orange-400" },
  { label: "Open Invoices", icon: Receipt, color: "text-cyan-400" },
  { label: "Amount Due", icon: Receipt, color: "text-red-400" },
];
const panels = [
  { label: "Active Work Orders", slug: "work-orders", icon: ClipboardList },
  { label: "Pending Estimates", slug: "estimates", icon: FileText },
  { label: "Open Invoices", slug: "invoices", icon: Receipt },
  { label: "Recent Documents", slug: "documents", icon: FolderOpen },
] as const;
export function PortalDashboard({
  profile,
  onNavigate,
}: {
  profile: PortalProfile | undefined;
  onNavigate: (section: PortalSection) => void;
}) {
  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {profile ? `Welcome, ${profile.name}` : "Customer dashboard"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your work orders, projects, estimates, invoices, and documents.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {metrics.map(({ label, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-lg border border-border bg-card p-3"
          >
            <Icon className={`mb-2 size-4 ${color}`} />
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-xl font-semibold">—</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4">
        {panels
          .filter((panel) => panel.slug === "documents")
          .map(({ label, slug, icon: Icon }) => (
            <section
              key={slug}
              className="rounded-lg border border-border bg-card"
            >
              <header className="flex items-center justify-between border-b border-border p-4">
                <h2 className="text-sm font-medium">{label}</h2>
                <button
                  className="cursor-pointer text-xs text-primary hover:underline"
                  onClick={() => onNavigate(slug)}
                >
                  View all
                </button>
              </header>
              <div className="p-8 text-center text-xs text-muted-foreground">
                <Icon className="mx-auto mb-2 size-6" />
                {profile
                  ? "Business data not connected yet."
                  : "Select a customer to view their documents."}
              </div>
            </section>
          ))}
      </div>
    </div>
  );
}
