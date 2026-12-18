"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Hash,
  Palette,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";
import { authApi } from "@/store/api/authApi";
import { useEmployeeWorkspace } from "@/features/auth/hooks/useEmployeeWorkspace";
import { EmployeeInformation } from "@/features/employees/components/EmployeeInformation";
import { EmployeeTimeZone } from "@/features/employees/components/EmployeeTimeZone";
import { PersonalPayRates } from "@/features/payroll/components/PersonalPayRates";
import { EmployeeOrganization } from "@/features/locations/components/EmployeeOrganization";
import { useProfileLocation } from "@/features/locations/hooks/useProfileLocation";
import { EmployeeNumbering } from "@/features/document-numbering/components/EmployeeNumbering";
import { AppearanceSettings } from "@/components/ui/AppearanceSettings";
import { SecurityPanel } from "@/features/account-security/SecurityPanel";

const tabs = [
  { key: "info", label: "Info", icon: UserRound },
  { key: "settings", label: "My settings", icon: SlidersHorizontal },
  { key: "organization", label: "Organization", icon: Building2 },
  { key: "numbering", label: "Document numbering", icon: Hash },
  { key: "appearance", label: "Appearance", icon: Palette },
  { key: "security", label: "Security", icon: ShieldCheck },
] as const;

function ProfileContent() {
  const query = authApi.endpoints.currentUser.useQuery("office");
  const session = query.currentData;
  const { member, memberships, selectOrganization } =
    useEmployeeWorkspace(session);
  const location = useProfileLocation(
    member?.organizationId,
    member?.organization.name,
  );
  const search = useSearchParams();
  const tab =
    tabs.find((item) => item.key === search.get("tab"))?.key ?? "info";
  const [chosenTimeZone, setChosenTimeZone] = useState<string | null>(null);
  if (query.isError)
    return (
      <p role="alert" className="text-sm text-destructive">
        Unable to load your account information.
      </p>
    );
  if (!session || !member)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        {query.isLoading
          ? "Loading profile…"
          : "No authorized employee workspace."}
      </p>
    );
  const user = session.user;
  const initials = (
    user.firstName.slice(0, 1) + user.lastName.slice(0, 1)
  ).toUpperCase();
  const timeZone = location.timeZone ?? "America/Chicago";
  return (
    <div className="max-w-3xl space-y-4">
      <header className="space-y-1.5">
        <Link
          href="/employee"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back
        </Link>
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary">
            <UserRound className="size-4.5" />
          </span>
          <h1 className="text-xl font-semibold tracking-tight">Profile</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Your account, documents, appearance and organization
        </p>
      </header>
      <nav aria-label="Profile sections" className="flex flex-wrap gap-2">
        {tabs.map(({ key, label, icon: Icon }) => {
          const active = tab === key;
          return (
            <Link
              key={key}
              href={
                key === "info"
                  ? "/employee/profile"
                  : `/employee/profile?tab=${key}`
              }
              aria-current={active ? "page" : undefined}
              scroll={false}
              className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium wt-focus-ring ${active ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"}`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      {tab === "info" && (
        <EmployeeInformation
          name={[user.firstName, user.lastName].filter(Boolean).join(" ")}
          role={member.role
            .toLowerCase()
            .replace(/_/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase())}
          email={user.email}
          phone={
            "phone" in user && typeof user.phone === "string"
              ? user.phone
              : undefined
          }
        />
      )}
      {tab === "settings" && (
        <div className="space-y-4">
          <EmployeeTimeZone
            value={chosenTimeZone ?? timeZone}
            onChange={setChosenTimeZone}
          />
          <PersonalPayRates
            timeZoneChanged={
              chosenTimeZone !== null && chosenTimeZone !== timeZone
            }
          />
        </div>
      )}
      {tab === "organization" && (
        <EmployeeOrganization
          organizationId={member.organizationId}
          organizationName={member.organization.name}
          organizations={memberships.map((item) => ({
            id: item.organizationId,
            name: item.organization.name,
          }))}
          onOrganizationChange={selectOrganization}
          locationId={location.locationId}
          locations={location.locations}
          onLocationChange={location.select}
          locationStatus={location.status}
        />
      )}
      {tab === "numbering" && (
        <EmployeeNumbering
          key={member.organizationId + ":" + user.id}
          initials={initials}
        />
      )}
      {tab === "appearance" && <AppearanceSettings />}
      {tab === "security" && <SecurityPanel />}
    </div>
  );
}
export default function Page() {
  return (
    <Suspense
      fallback={
        <p className="text-sm text-muted-foreground">Loading profile…</p>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}
