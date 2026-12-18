"use client";
import { useState } from "react";
import { Building2, Mail, Phone, MapPin } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { Button } from "@/components/ui/Button";
import { RecordFields } from "@/components/ui/RecordPanel";
import type { PortalProfile } from "@/features/customer-portal/portal.types";
export interface CustomerContactDraft {
  name: string;
  email: string;
  phone: string;
  billingAddress: string;
}
export function CustomerInformation({
  profile,
  locations,
  onSave,
  customerSince,
  accountStatus,
}: {
  profile: PortalProfile;
  locations?: readonly { id: string; name: string }[];
  onSave?: (draft: CustomerContactDraft) => Promise<void>;
  customerSince?: string;
  accountStatus?: string;
}) {
  const [draft, setDraft] = useState<CustomerContactDraft>({
    name: profile.name,
    email: profile.email ?? "",
    phone: profile.phone ?? "",
    billingAddress: [
      profile.addressLine1,
      profile.addressLine2,
      profile.city,
      profile.stateRegion,
      profile.postalCode,
      profile.country,
    ]
      .filter(Boolean)
      .join(", "),
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fields = [
    {
      key: "name",
      label: "Company Name",
      icon: Building2,
      placeholder: "Company name",
    },
    {
      key: "email",
      label: "Email",
      icon: Mail,
      placeholder: "email@example.com",
    },
    {
      key: "phone",
      label: "Phone",
      icon: Phone,
      placeholder: "(555) 000-0000",
    },
    {
      key: "billingAddress",
      label: "Billing Address",
      icon: MapPin,
      placeholder: "123 Main St, City, ST 12345",
    },
  ] as const;
  async function save() {
    if (!onSave || busy) return;
    setBusy(true);
    setError("");
    try {
      await onSave(draft);
    } catch {
      setError("Unable to save changes.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-4">
      <SectionCard title="Contact Information">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void save();
          }}
          className="space-y-4 p-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {fields.map(({ key, label, icon: Icon, placeholder }) => (
              <label key={key} className="min-w-0 space-y-1">
                <span className="flex items-center gap-2 text-sm">
                  <Icon className="size-4" />
                  {label}
                </span>
                <input
                  value={
                    onSave
                      ? draft[key]
                      : key === "name"
                        ? profile.name
                        : key === "email"
                          ? (profile.email ?? "")
                          : key === "phone"
                            ? (profile.phone ?? "")
                            : [
                                profile.addressLine1,
                                profile.addressLine2,
                                profile.city,
                                profile.stateRegion,
                                profile.postalCode,
                                profile.country,
                              ]
                                .filter(Boolean)
                                .join(", ")
                  }
                  type={
                    key === "email" ? "email" : key === "phone" ? "tel" : "text"
                  }
                  placeholder={placeholder}
                  required={key === "name"}
                  readOnly={!onSave}
                  disabled={busy}
                  onChange={(e) =>
                    setDraft((v) => ({ ...v, [key]: e.target.value }))
                  }
                  className="block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm wt-focus-ring"
                />
              </label>
            ))}
          </div>
          {error && (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {!onSave && (
              <p className="text-xs text-muted-foreground">
                Contact your service provider to update these details.
              </p>
            )}
            <Button
              className="ml-auto text-sm"
              type="submit"
              disabled={!onSave || busy}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </SectionCard>
      <SectionCard title="Account Information">
        <RecordFields
          fields={[
            { label: "Customer Number", value: profile.customerNumber },
            { label: "Customer Since", value: customerSince },
            { label: "Account Status", value: accountStatus },
          ]}
        />
      </SectionCard>
      <SectionCard title="Active portal locations">
        {locations?.length ? (
          <ul className="divide-y divide-border">
            {locations.map((l) => (
              <li key={l.id} className="flex items-center gap-2 p-4 text-sm">
                <MapPin className="size-4 text-muted-foreground" />
                {l.name}
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-4 text-sm text-muted-foreground">
            {locations
              ? "No service locations are currently shared with your portal."
              : "Service location information unavailable."}
          </p>
        )}
      </SectionCard>
    </div>
  );
}
