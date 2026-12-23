"use client";
import { useState } from "react";
import {
  // CreditCard, // Deferred financial tabs.
  // DollarSign, // Deferred financial tabs.
  FileText,
  // Hash, // Deferred financial tabs.
  Percent,
  Save,
  Settings,
  // ShieldCheck, // Deferred financial tabs.
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { EmptyState, SectionCard } from "@/components/ui/WorkspaceTable";
// Organization numbering is now owned by Company Settings.
import { useAppSelector } from "@/store/hooks";
import {
  costCodeCatalog,
  laborClassCatalog,
  // paymentTermCatalog,
  taxCategoryCatalog,
} from "../financial-catalogs";
import type {
  FinancialSettingsPreview,
  FinancialSettingsTab,
} from "../financial-settings.types";
import { validateSettings } from "../financial-settings.utils";
// import { ApprovalRulesPanel } from "./ApprovalRulesPanel";
// import { BillingDefaultsPanel } from "./BillingDefaultsPanel";
import { FinancialCatalog } from "./FinancialCatalog";
import { GeneralSettingsPanel } from "./GeneralSettingsPanel";

const tabs = [
  { key: "general", label: "General", icon: Settings },
  // { key: "numbering", label: "Numbering", icon: Hash },
  // { key: "billing", label: "Billing Defaults", icon: DollarSign },
  // { key: "approvals", label: "Approval Rules", icon: ShieldCheck },
  // { key: "payment-terms", label: "Payment Terms", icon: CreditCard },
  { key: "cost-codes", label: "Cost Codes", icon: FileText },
  { key: "tax", label: "Tax Categories", icon: Percent },
  { key: "labor", label: "Labor Classes", icon: Users },
] as const;

export function FinancialSettingsView({
  previewData,
}: {
  previewData?: FinancialSettingsPreview;
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return (
    <FinancialSettingsBoard
      key={JSON.stringify([organizationId, locationId])}
      initial={organizationId ? previewData : undefined}
    />
  );
}

function FinancialSettingsBoard({
  initial,
}: {
  initial?: FinancialSettingsPreview;
}) {
  const [tab, setTab] = useState<FinancialSettingsTab>("general");
  const [draft, setDraft] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);
  function update<K extends keyof FinancialSettingsPreview>(
    key: K,
    value: FinancialSettingsPreview[K],
  ) {
    setDraft((previous) =>
      previous ? { ...previous, [key]: value } : previous,
    );
    setError("");
    setMessage("");
  }
  function save() {
    if (!draft) return;
    const invalid = validateSettings(draft);
    if (invalid) {
      setTab(invalid.tab);
      setError(invalid.message);
      setMessage("");
      return;
    }
    setSaved(draft);
    setError("");
    setMessage("Preview settings saved for this page only.");
  }
  return (
    <section className="space-y-5">
      <PageHeader
        title="Financial Settings"
        description="Configure general financial defaults, cost codes, tax categories, and labor classifications."
        breadcrumbs={[]}
        icon={<Settings className="size-4" />}
        actions={
          <Button className="gap-2 text-sm" disabled={!draft} onClick={save}>
            <Save className="size-4" /> Save Settings
          </Button>
        }
      />
      {draft && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample settings only. No changes are persisted
          or applied to billing, numbering, or reports.{" "}
          {message || (dirty ? "Unsaved preview changes." : "")}
        </p>
      )}
      <SectionTabs
        tabs={tabs}
        value={tab}
        onChange={setTab}
        label="Financial settings"
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {!draft ? (
        <SectionCard>
          <EmptyState
            icon={Settings}
            title={
              tabs.find((item) => item.key === tab)?.label +
              " is not connected yet."
            }
            description="Financial configuration is not available until the server integration is implemented."
          />
        </SectionCard>
      ) : (
        <>
          {tab === "general" && (
            <GeneralSettingsPanel
              value={draft.general}
              onChange={(value) => update("general", value)}
            />
          )}
          {/* Numbering moved to Company Settings. Deferred financial workflows:
          {tab === "billing" && (
            <BillingDefaultsPanel
              value={draft.billing}
              onChange={(value) => update("billing", value)}
            />
          )}
          {tab === "approvals" && (
            <ApprovalRulesPanel
              value={draft.approvals}
              onChange={(value) => update("approvals", value)}
            />
          )}
          {tab === "payment-terms" && (
            <FinancialCatalog
              key="payment-terms"
              definition={paymentTermCatalog}
              rows={draft.paymentTerms}
              onChange={(value) => update("paymentTerms", value)}
            />
          )}
          */}
          {tab === "cost-codes" && (
            <FinancialCatalog
              key="cost-codes"
              definition={costCodeCatalog}
              rows={draft.costCodes}
              onChange={(value) => update("costCodes", value)}
            />
          )}
          {tab === "tax" && (
            <FinancialCatalog
              key="tax"
              definition={taxCategoryCatalog}
              rows={draft.taxCategories}
              onChange={(value) => update("taxCategories", value)}
            />
          )}
          {tab === "labor" && (
            <FinancialCatalog
              key="labor"
              definition={laborClassCatalog}
              rows={draft.laborClasses}
              onChange={(value) => update("laborClasses", value)}
            />
          )}
        </>
      )}
    </section>
  );
}
