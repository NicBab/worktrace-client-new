"use client";

import { useState } from "react";
import {
  Bell,
  Building2,
  CreditCard,
  Globe,
  Hash,
  Palette,
  Save,
  Settings,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { EmptyState, SectionCard } from "@/components/ui/WorkspaceTable";
import { OrganizationNumbering } from "@/features/document-numbering/components/OrganizationNumbering";
import { useAppSelector } from "@/store/hooks";
import type {
  BrandingSettings,
  CompanySettingsPreview,
  CompanySettingsTab,
} from "../company-settings.types";
import { validateCompanySettings } from "../company-settings.utils";
import { BrandingSettingsPanel } from "./BrandingSettingsPanel";
import { GeneralSettingsPanel } from "./GeneralSettingsPanel";
import { NotificationSettingsPanel } from "./NotificationSettingsPanel";
import { OperationalSettingsPanel } from "./OperationalSettingsPanel";
import { RegionalSettingsPanel } from "./RegionalSettingsPanel";
import { SubscriptionSettingsPanel } from "./SubscriptionSettingsPanel";

const tabs = [
  { key: "general", label: "General", icon: Building2 },
  { key: "regional", label: "Regional", icon: Globe },
  { key: "branding", label: "Branding", icon: Palette },
  { key: "operational", label: "Operational", icon: SlidersHorizontal },
  { key: "numbering", label: "Numbering", icon: Hash },
  { key: "subscription", label: "Subscription", icon: CreditCard },
  { key: "notifications", label: "Notifications", icon: Bell },
] as const;

export function CompanySettingsView({
  previewData,
}: {
  previewData?: CompanySettingsPreview;
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  return (
    <CompanySettingsBoard
      key={organizationId}
      initial={organizationId ? previewData : undefined}
    />
  );
}

function CompanySettingsBoard({
  initial,
}: {
  initial?: CompanySettingsPreview;
}) {
  const [tab, setTab] = useState<CompanySettingsTab>("general");
  const [draft, setDraft] = useState(initial);
  const [saved, setSaved] = useState(initial);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);

  function update<K extends keyof CompanySettingsPreview>(
    key: K,
    value: CompanySettingsPreview[K],
  ) {
    setDraft((previous) =>
      previous ? { ...previous, [key]: value } : previous,
    );
    setError("");
    setMessage("");
  }
  function updateBranding(patch: Partial<BrandingSettings>) {
    setDraft((previous) =>
      previous
        ? { ...previous, branding: { ...previous.branding, ...patch } }
        : previous,
    );
    setError("");
    setMessage("");
  }
  function save() {
    if (!draft) return;
    const invalid = validateCompanySettings(draft);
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
        title="Company Settings"
        description="Manage your organization profile, regional preferences, and operational defaults."
        breadcrumbs={["Administration", "Company Settings"]}
        icon={<Settings className="size-4" />}
        actions={
          <Button onClick={save} disabled={!draft} className="gap-2 text-sm">
            <Save className="size-4" /> Save changes
          </Button>
        }
      />
      {draft && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample settings only. No changes are persisted
          or applied across the organization.{" "}
          {message || (dirty ? "Unsaved preview changes." : "")}
        </p>
      )}
      <SectionTabs
        tabs={tabs}
        value={tab}
        onChange={setTab}
        label="Company settings"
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
            description="Company settings will be available when the server integration is implemented."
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
          {tab === "regional" && (
            <RegionalSettingsPanel
              value={draft.regional}
              onChange={(value) => update("regional", value)}
            />
          )}
          {tab === "branding" && (
            <BrandingSettingsPanel
              value={draft.branding}
              onChange={updateBranding}
            />
          )}
          {tab === "operational" && (
            <OperationalSettingsPanel
              value={draft.operational}
              onChange={(value) => update("operational", value)}
            />
          )}
          {tab === "numbering" && (
            <OrganizationNumbering
              records={draft.numbering}
              onChange={(value) => update("numbering", value)}
            />
          )}
          {tab === "subscription" && (
            <SubscriptionSettingsPanel value={draft.subscription} />
          )}
          {tab === "notifications" && (
            <NotificationSettingsPanel
              value={draft.notifications}
              onChange={(value) => update("notifications", value)}
            />
          )}
        </>
      )}
    </section>
  );
}
