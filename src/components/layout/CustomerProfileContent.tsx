"use client";
import { useState, type ReactNode } from "react";
import { UserRound, Building2, Hash, Palette, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { CustomerInformation } from "@/features/customers/components/CustomerInformation";
import {
  CustomerOrganization,
  type CustomerOrganizationProps,
} from "@/features/locations/components/CustomerOrganization";
import { CustomerNumbering } from "@/features/document-numbering/components/CustomerNumbering";
import { AppearanceSettings } from "@/components/ui/AppearanceSettings";
import { Panel } from "@/components/ui/ReportEditorUI";
import type { PortalProfile } from "@/features/customer-portal/portal.types";
const tabs = [
  { key: "info", label: "Info", icon: UserRound },
  { key: "organization", label: "Organization", icon: Building2 },
  { key: "numbering", label: "Document numbering", icon: Hash },
  { key: "appearance", label: "Appearance", icon: Palette },
  { key: "security", label: "Security", icon: ShieldCheck },
] as const;
export function CustomerProfileContent({
  profile,
  organization,
  security,
  initialTab,
  onBack,
}: {
  profile: PortalProfile;
  organization: CustomerOrganizationProps;
  security?: ReactNode;
  initialTab?: string;
  onBack?: () => void;
}) {
  const [tab, setTab] = useState(
    tabs.find((t) => t.key === initialTab)?.key ?? "info",
  );
  return (
    <div className="max-w-3xl space-y-4">
      <PageHeader
        title="Profile"
        description="Your company details, documents, appearance and organization"
        breadcrumbs={[]}
        icon={<UserRound className="size-4" />}
        onBack={onBack}
      />
      <SectionTabs
        tabs={tabs}
        value={tab}
        onChange={setTab}
        label="Profile sections"
      />
      {tab === "info" && (
        <CustomerInformation
          key={profile.id}
          profile={profile}
          locations={organization.locations}
        />
      )}{" "}
      {tab === "organization" && <CustomerOrganization {...organization} />}{" "}
      {tab === "numbering" && <CustomerNumbering />}{" "}
      {tab === "appearance" && <AppearanceSettings />}{" "}
      {tab === "security" &&
        (security ?? (
          <Panel
            title="Account Security"
            subtitle="Security is managed by the signed-in customer."
          >
            <p className="p-4 text-sm text-muted-foreground">
              Customer account sign-in methods, authenticators, trusted devices
              and sessions cannot be viewed or changed in office management
              mode.
            </p>
          </Panel>
        ))}
    </div>
  );
}
