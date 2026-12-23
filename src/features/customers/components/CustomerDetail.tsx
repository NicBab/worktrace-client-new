"use client";
import {
  LayoutDashboard,
  Users,
  MapPin,
  FolderKanban,
  FolderOpen,
  Receipt,
  Activity,
} from "lucide-react";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { useState, type ReactNode } from "react";
import {
  ArrowLeft,
  Building2,
  ClipboardList,
  Pencil,
  Phone,
  Mail,
  ShieldAlert,
  FileText,
  Plus,
  UserPlus,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AssignmentEditor } from "@/features/locations/LocationControls";
import { useLocationAssignmentQuery } from "@/store/api/locationsApi";
import { CustomerAccess } from "./CustomerAccess";
import {
  CustomerStatus,
  ExportCustomers,
  outline,
  displayCustomerNumber,
} from "./CustomerPresentation";
import type { Customer, CustomerPreviewDetail } from "../customer.types";
const tabs = [
  { key: "Overview", label: "Overview", icon: LayoutDashboard },
  { key: "Contacts", label: "Contacts", icon: Users },
  { key: "Sites", label: "Sites", icon: MapPin },
  { key: "Projects", label: "Projects", icon: FolderKanban },
  { key: "Work Orders", label: "Work Orders", icon: ClipboardList },
  { key: "Reports", label: "Reports", icon: FileText },
  { key: "Documents", label: "Documents", icon: FolderOpen },
  { key: "Billing", label: "Billing", icon: Receipt },
  { key: "Activity", label: "Activity", icon: Activity },
] as const;
function Panel({
  title,
  children,
  action,
  subtitle,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="wt-surface overflow-hidden">
      <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-medium">{title}</h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
function Pair({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{name}</span>
      <span className="text-right">{children}</span>
    </div>
  );
}
function SampleRows({ rows }: { rows?: string[] }) {
  return rows ? (
    rows.length ? (
      <ul>
        {rows.map((row) => (
          <li
            key={row}
            className="border-b border-border px-4 py-3 text-sm last:border-0"
          >
            {row}
          </li>
        ))}
      </ul>
    ) : (
      <p className="p-4 text-sm text-muted-foreground">
        No linked sample records.
      </p>
    )
  ) : (
    <Pending />
  );
}
function Pending() {
  return (
    <p className="p-5 text-sm text-muted-foreground">
      Available after module integration.
    </p>
  );
}
function Sites({
  customer,
  canManage,
}: {
  customer: Customer;
  canManage: boolean;
}) {
  const path = `/customers/${customer.organizationId}/${customer.id}/locations`;
  const q = useLocationAssignmentQuery(path, {
    skip: !canManage,
    refetchOnMountOrArgChange: true,
  });
  const [access, setAccess] = useState(false);
  const locations =
    q.currentData?.availableLocations.filter(
      (l) =>
        l.status === "ACTIVE" &&
        (q.currentData?.mode === "ALL" ||
          q.currentData?.locationIds.includes(l.id)),
    ) ?? [];
  return (
    <div className="space-y-4">
      <Panel
        title="Portal locations"
        subtitle={
          q.currentData
            ? `${locations.length} accessible organization locations`
            : undefined
        }
        action={
          canManage ? (
            <AssignmentEditor path={path} label="Manage locations" />
          ) : undefined
        }
      >
        {!canManage ? (
          <Pending />
        ) : q.isError ? (
          <p className="p-4 text-sm text-destructive">
            Unable to load location permissions.
          </p>
        ) : !q.currentData ? (
          <p className="p-4 text-sm text-muted-foreground">
            Loading locations…
          </p>
        ) : locations.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">
            No assigned locations.
          </p>
        ) : (
          locations.map((l) => (
            <div
              key={l.id}
              className="flex items-center justify-between gap-3 border-b border-border px-4 py-4 last:border-0"
            >
              <div className="text-sm">
                {l.name}{" "}
                <span className="text-xs text-muted-foreground">{l.code}</span>{" "}
                <span className="rounded border border-emerald-500/30 px-1.5 text-xs text-emerald-500">
                  Active
                </span>
              </div>
              <button
                type="button"
                title="Manage customer portal invitations and access"
                aria-label="Manage customer portal invitations and access"
                onClick={() => setAccess(true)}
                className="rounded p-2 hover:bg-muted"
              >
                <UserPlus className="size-4" />
              </button>
            </div>
          ))
        )}
        {canManage && (
          <div className="border-t border-border p-3">
            <Button className={outline} onClick={() => setAccess(!access)}>
              <UserPlus className="mr-2 size-4" />
              {access ? "Close portal access" : "Manage portal access"}
            </Button>
          </div>
        )}
      </Panel>
      {access && canManage && <CustomerAccess id={customer.id} />}
    </div>
  );
}
export function CustomerDetail({
  customer: c,
  preview,
  canManage,
  back,
  edit,
}: {
  customer: Customer;
  preview?: CustomerPreviewDetail;
  canManage: boolean;
  back: () => void;
  edit: () => void;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("Overview");
  const info = [
    ["Legal name", c.legalName],
    ["Website", c.website],
    ["Billing email", c.billingEmail],
    ["Dispatch email", c.dispatchEmail],
    [
      "Address",
      [c.addressLine1, c.addressLine2, c.city, c.stateRegion, c.postalCode]
        .filter(Boolean)
        .join(", "),
    ],
    ["Preferred window", c.preferredServiceWindow],
  ];
  return (
    <div className="space-y-6 wt-animate-in">
      <header className="flex flex-wrap justify-between gap-3">
        <div className="space-y-1.5">
          <nav className="flex items-center gap-2 text-xs text-muted-foreground">
            <button
              onClick={back}
              className="flex items-center gap-1 hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </button>
            <span>/</span>
            <button onClick={back}>Customers</button>
            <span>/</span>
            <span className="text-foreground">{c.name}</span>
          </nav>
          <h1 className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <Building2 className="size-4" />
            </span>
            {c.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {displayCustomerNumber(c.customerNumber)} ·{" "}
            {c.customerTypeName || "—"}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <ExportCustomers rows={[c]} />
          {canManage && (
            <Button className={outline} onClick={edit}>
              <Pencil className="mr-1 size-3.5" />
              Edit
            </Button>
          )}
          <Button
            className="!h-8 !px-3 !py-0 !text-xs"
            disabled
            title="Work orders module pending"
          >
            <ClipboardList className="mr-1 size-3.5" />
            New Work Order
          </Button>
        </div>
      </header>
      <div className="grid gap-4 lg:grid-cols-4">
        <aside className="space-y-4">
          <Panel title="Account">
            <div className="space-y-3 p-4">
              <Pair name="Status">
                <CustomerStatus status={c.status} />
              </Pair>
              <Pair name="Industry">{c.industry || "—"}</Pair>
              <Pair name="Type">{c.customerTypeName || "—"}</Pair>
              <Pair name="Open WOs">{preview?.orders.length ?? "—"}</Pair>
              <Pair name="Active Projects">
                {preview?.activeProjectCount ?? "—"}
              </Pair>
            </div>
          </Panel>
          <Panel title="Primary contact">
            <div className="space-y-2 p-4 text-sm">
              <p className="flex items-center gap-2">
                <Phone className="size-3.5 text-muted-foreground" />
                {c.phone || "—"}
              </p>
              <p className="flex items-center gap-2 break-all">
                <Mail className="size-4 shrink-0 text-muted-foreground" />
                {c.email || "—"}
              </p>
            </div>
          </Panel>
          <Panel title="Operational notes">
            <p className="p-4 text-xs leading-relaxed text-muted-foreground">
              {c.operationalInstructions || "—"}
            </p>
          </Panel>
          <Panel title="Requirements">
            <div className="space-y-1.5 p-4 text-xs">
              {c.purchaseOrderRequired && (
                <p className="flex gap-2">
                  <ShieldAlert className="size-3 text-amber-400" />
                  Purchase order required
                </p>
              )}
              {c.customerSignatureRequired && (
                <p className="flex gap-2">
                  <ShieldAlert className="size-3 text-amber-400" />
                  Customer signature required
                </p>
              )}
              {!c.purchaseOrderRequired && !c.customerSignatureRequired && "—"}
            </div>
          </Panel>
        </aside>
        <main className="min-w-0 space-y-4 lg:col-span-3">
          <SectionTabs
            tabs={tabs}
            value={tab}
            onChange={setTab}
            label="Customer sections"
          />
          {tab === "Overview" && (
            <>
              <Panel title="Customer information">
                <div className="grid gap-4 p-4 sm:grid-cols-2">
                  {info.map(([k, v]) => (
                    <div key={k}>
                      <p className="text-xs text-muted-foreground">{k}</p>
                      <p
                        className={`break-words text-sm ${k === "Website" ? "text-primary" : ""}`}
                      >
                        {v || "—"}
                      </p>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel title="Recent work orders">
                <SampleRows rows={preview?.orders} />
              </Panel>
            </>
          )}
          {tab === "Contacts" && (
            <Panel
              title="Contacts"
              action={
                <Button className={outline} disabled>
                  <Plus className="mr-1 size-3.5" />
                  Add
                </Button>
              }
            >
              <Pending />
            </Panel>
          )}
          {tab === "Sites" &&
            (preview ? (
              <Panel title="Portal locations">
                <SampleRows rows={preview.sites} />
              </Panel>
            ) : (
              <Sites customer={c} canManage={canManage} />
            ))}
          {(tab === "Projects" ||
            tab === "Work Orders" ||
            tab === "Activity") && (
            <Panel title={tab === "Activity" ? "Activity timeline" : tab}>
              <SampleRows
                rows={
                  tab === "Projects"
                    ? preview?.projects
                    : tab === "Work Orders"
                      ? preview?.orders
                      : undefined
                }
              />
            </Panel>
          )}
          {tab === "Reports" && (
            <div className="grid gap-4 md:grid-cols-2">
              <Panel title="Daily Labor Reports">
                <SampleRows rows={preview?.reports} />
              </Panel>
              <Panel title="Safety Reports">
                <SampleRows rows={preview?.safety} />
              </Panel>
            </div>
          )}
          {tab === "Documents" && (
            <Panel
              title="Documents"
              action={
                <Button className={outline} disabled>
                  <FileText className="mr-1 size-3.5" />
                  Open Document Vault
                </Button>
              }
            >
              <div className="py-10 text-center">
                <div className="mx-auto mb-3 grid size-12 place-items-center rounded-xl border border-border bg-muted/30">
                  <FileText className="size-5 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium">
                  Document Vault integration pending
                </p>
                <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
                  Document management is available in the Document Vault after
                  integration.
                </p>
              </div>
            </Panel>
          )}
          {tab === "Billing" && (
            <>
              <Panel title="Financial Summary">
                <div className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-4">
                  {[
                    "Total Billed",
                    "Total Paid",
                    "Outstanding",
                    "Past Due",
                  ].map((t, i) => (
                    <div key={t}>
                      <p className="text-xs text-muted-foreground">{t}</p>
                      <p
                        className={`text-lg font-semibold ${i === 2 ? "text-amber-400" : i === 3 ? "text-rose-400" : ""}`}
                      >
                        —
                      </p>
                    </div>
                  ))}
                </div>
              </Panel>
              <Panel title="Recent Invoices">
                <Pending />
              </Panel>
              <Panel title="Recent Estimates">
                <Pending />
              </Panel>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
