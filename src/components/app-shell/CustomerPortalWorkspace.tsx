"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Globe,
  Menu,
  X,
  Search,
  ChevronDown,
  Check,
} from "lucide-react";
import { useCustomersQuery } from "@/store/api/customersApi";
import { usePortalProfileQuery } from "@/store/api/customerPortalApi";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import {
  portalNavigation,
  type PortalSection,
} from "@/features/customer-portal/portal.config";
import { compactField } from "@/components/ui/WorkspaceTable";
import { CustomerDocumentsContent } from "@/components/layout/CustomerDocumentsContent";
import { CustomerMessages } from "@/features/messages/components/CustomerMessages";
import { CustomerProfileContent } from "@/components/layout/CustomerProfileContent";
import { CustomerDashboard } from "@/features/dashboard/components/CustomerDashboard";
import { CustomerWorkOrders } from "@/features/work-orders/components/CustomerWorkOrders";
import { CustomerProjects } from "@/features/projects/components/CustomerProjects";
import { CustomerEstimates } from "@/features/estimates/components/CustomerEstimates";
import { CustomerInvoices } from "@/features/invoices/components/CustomerInvoices";
import { CustomerApprovals } from "@/features/approvals/components/CustomerApprovals";
export function CustomerPortalWorkspace({
  session,
}: {
  session: AuthenticationResult;
}) {
  const membership = session.memberships.find((m) =>
    ["OWNER", "ADMIN", "MANAGER"].includes(m.role),
  );
  if (!membership)
    return (
      <main className="p-6">
        Customer portal access required.{" "}
        <Link href="/dashboard" className="text-primary">
          Back to App
        </Link>
      </main>
    );
  return (
    <Workspace
      key={membership.organizationId}
      organizationId={membership.organizationId}
      organizationName={membership.organization.name}
      session={session}
    />
  );
}
function Workspace({
  organizationId,
  organizationName,
  session,
}: {
  organizationId: string;
  organizationName: string;
  session: AuthenticationResult;
}) {
  const [page, setPage] = useState(1),
    [customerId, setCustomerId] = useState(""),
    [section, setSection] = useState<PortalSection>("dashboard"),
    [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [querySearch, setQuerySearch] = useState("");
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setQuerySearch(search.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  const list = useCustomersQuery({
    organizationId,
    page,
    search: querySearch || undefined,
  });
  const profile = usePortalProfileQuery(
    { organizationId, customerId, mode: "office" },
    { skip: !customerId },
  );
  const customers = list.currentData?.customers ?? [];
  const searching = search.trim() !== querySearch || list.isFetching;
  const selected = profile.currentData;

  const button =
    "cursor-pointer rounded-md border border-border px-3 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-50 lg:shrink-0";
  return (
    <div className="min-h-dvh bg-background lg:flex lg:flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-background">
        <div className="flex min-h-14 w-full items-center gap-2 px-4 py-2 lg:gap-3 lg:py-0 lg:pl-0 lg:pr-4">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "portal-mobile-navigation" : undefined}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-accent lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <div className="flex shrink-0 items-center gap-2 lg:h-14 lg:w-60 lg:gap-3 lg:border-r lg:border-sidebar-border lg:bg-sidebar lg:px-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Globe className="size-4" />
            </span>
            <span className="shrink-0 text-sm font-semibold">WorkTrace</span>
          </div>
          <span className="text-muted-foreground lg:hidden">|</span>
          <span className="min-w-0 truncate text-sm font-medium">
            Customer Portal · Management{selected ? ` · ${selected.name}` : ""}
          </span>
          <span className="ml-auto hidden text-xs text-muted-foreground lg:block">
            {session.user.firstName} {session.user.lastName} ·{" "}
            {organizationName}
          </span>
          <Link
            href="/dashboard"
            className="ml-auto flex shrink-0 items-center gap-1 text-xs text-muted-foreground hover:text-foreground lg:ml-0"
          >
            <ArrowLeft className="size-3.5" />
            Back to App
          </Link>
        </div>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <aside className="flex h-dvh w-60 max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-border bg-background p-3">
            <div className="mb-4 flex items-center justify-between gap-2 px-2">
              <span className="text-sm font-semibold">Customer Portal</span>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMenuOpen(false)}
                className="cursor-pointer rounded-md p-2 hover:bg-accent"
              >
                <X className="size-4" />
              </button>
            </div>
            <nav
              id="portal-mobile-navigation"
              aria-label="Customer portal mobile navigation"
              className="flex flex-col gap-1"
            >
              {portalNavigation.map(({ label, slug, icon: Icon }) => (
                <button
                  key={slug}
                  aria-current={section === slug ? "page" : undefined}
                  onClick={() => {
                    setSection(slug);
                    setMenuOpen(false);
                  }}
                  className={`flex h-9 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 text-left text-sm font-medium ${section === slug ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
                >
                  <Icon className="size-4 shrink-0" />
                  {label}
                </button>
              ))}
            </nav>
          </aside>
          <button
            type="button"
            className="flex-1 bg-black/50"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}
<<<<<<< HEAD
      <div className="grid w-full grid-cols-1 gap-5 px-4 py-5 lg:flex-1 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-0 lg:p-0">
        <aside className="hidden lg:block lg:border-r lg:border-sidebar-border lg:bg-sidebar">
          <nav aria-label="Customer portal" className="flex flex-col gap-1 lg:sticky lg:top-14 lg:max-h-[calc(100dvh-3.5rem)] lg:overflow-y-auto lg:px-2 lg:py-3">
=======
      <div className="grid w-full grid-cols-1 gap-5 px-4 py-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-6">
        <aside className="hidden lg:block lg:min-h-0 lg:overflow-y-auto lg:border-r lg:border-sidebar-border lg:bg-sidebar lg:px-2 lg:py-3">
          <nav aria-label="Customer portal" className="flex flex-col gap-1">
>>>>>>> 79ebdcc89691cdbd3f6c2cf20a68437c918857c9
            {portalNavigation.map(({ label, slug, icon: Icon }) => (
              <button
                key={slug}
                aria-current={section === slug ? "page" : undefined}
                onClick={() => {
                  setSection(slug);
                  setMenuOpen(false);
                }}
                className={`flex h-9 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg px-2.5 text-left text-sm font-medium ${section === slug ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </button>
            ))}
          </nav>
        </aside>
<<<<<<< HEAD
        <main className="min-w-0 lg:px-8 lg:py-6">
=======
        <main className="min-w-0 lg:min-h-0 lg:overflow-y-auto lg:px-8 lg:py-6">
>>>>>>> 79ebdcc89691cdbd3f6c2cf20a68437c918857c9
          <div className="mb-6 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold">
                Customer portal management
              </h1>
              <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
                Read-only view
              </span>
            </div>
            <div className="relative w-full max-w-md">
              <button
                type="button"
                aria-expanded={pickerOpen}
                aria-controls="customer-picker"
                onClick={() => setPickerOpen((v) => !v)}
                className={`${compactField} flex w-full cursor-pointer items-center justify-between gap-2 text-left`}
              >
                <span className="truncate">
                  {selected?.name ??
                    (customerId ? "Loading customer…" : "Select customer")}
                </span>
                <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
              </button>
              {pickerOpen && (
                <>
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label="Close customer selector"
                    className="fixed inset-0 z-30 cursor-default"
                    onClick={() => setPickerOpen(false)}
                  />
                  <div
                    id="customer-picker"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setPickerOpen(false);
                    }}
                    className="absolute left-0 right-0 top-full z-40 mt-1 rounded-lg border border-border bg-popover p-2 text-popover-foreground shadow-lg"
                  >
                    <div className="relative">
                      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                      <input
                        autoFocus
                        aria-label="Search customers"
                        placeholder="Search customers…"
                        className={`${compactField} w-full !pl-9`}
                        value={search}
                        onChange={(e) => {
                          setSearch(e.target.value);
                          setPage(1);
                        }}
                      />
                    </div>
                    <div
                      className="mt-2 h-52 overflow-y-auto"
                      aria-busy={searching}
                    >
                      {searching ? (
                        <p className="p-3 text-sm text-muted-foreground">
                          Searching customers…
                        </p>
                      ) : list.isError ? (
                        <p className="p-3 text-sm text-muted-foreground">
                          Unable to load customers.
                        </p>
                      ) : customers.length ? (
                        customers.map((c) => (
                          <button
                            type="button"
                            key={c.id}
                            onClick={() => {
                              setCustomerId(c.id);
                              setPickerOpen(false);
                              setSearch("");
                              setPage(1);
                            }}
                            className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                          >
                            <span className="flex-1 truncate">{c.name}</span>
                            {c.id === customerId && (
                              <Check className="size-4 text-primary" />
                            )}
                          </button>
                        ))
                      ) : (
                        <p className="p-3 text-sm text-muted-foreground">
                          No matching customers.
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-border pt-2">
                      <button
                        type="button"
                        className={button}
                        disabled={page === 1 || searching}
                        onClick={() => setPage((p) => p - 1)}
                      >
                        Previous
                      </button>
                      <span className="text-xs">Page {page}</span>
                      <button
                        type="button"
                        className={button}
                        disabled={customers.length < 50 || searching}
                        onClick={() => setPage((p) => p + 1)}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
          {!customerId ? (
            section === "dashboard" ? (
              <CustomerDashboard onNavigate={setSection} />
            ) : (
              <p className="text-sm text-muted-foreground">
                Select a customer to view their portal.
              </p>
            )
          ) : profile.isError ? (
            <p role="alert">Unable to access this customer portal.</p>
          ) : !selected ? (
            <p>Loading customer…</p>
          ) : section === "dashboard" ? (
            <CustomerDashboard name={selected.name} onNavigate={setSection} />
          ) : section === "work-orders" ? (
            <CustomerWorkOrders
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "projects" ? (
            <CustomerProjects
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "estimates" ? (
            <CustomerEstimates
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "invoices" ? (
            <CustomerInvoices
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "approvals" ? (
            <CustomerApprovals
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "profile" ? (
            <CustomerProfileContent
              key={customerId}
              profile={selected}
              organization={{
                accountId: customerId,
                accountName: selected.name,
                accounts: [{ id: customerId, name: selected.name }],
              }}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "documents" ? (
            <CustomerDocumentsContent
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : section === "messages" ? (
            <CustomerMessages
              key={customerId}
              onBack={() => setSection("dashboard")}
            />
          ) : null}
        </main>
      </div>
    </div>
  );
}
