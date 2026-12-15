"use client";
import {
  Building2,
  Search,
  Sun,
  Moon,
  Bell,
  Plus,
  ChevronDown,
  Menu,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LocationSelector } from "@/features/locations/LocationControls";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  clearWorkspace,
  setActiveOrganization,
} from "@/store/slices/workspaceSlice";
import { baseApi } from "@/store/api/baseApi";
import { useLogoutMutation } from "@/store/api/authApi";
import type { AuthenticationResult } from "@/features/auth/auth.types";
export function AppTopbar({
  session,
  onMenu,
}: {
  session: AuthenticationResult;
  onMenu: () => void;
}) {
  const [logout, { isLoading }] = useLogoutMutation();
  const [error, setError] = useState(false);
  const dispatch = useAppDispatch();
  const activeId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const officeMemberships = session.memberships.filter((m) =>
    ["OWNER", "ADMIN", "MANAGER", "ACCOUNTING"].includes(m.role),
  );
  const router = useRouter();
  const [light, setLight] = useState(false);
  async function signOut() {
    try {
      await logout().unwrap();
      dispatch(clearWorkspace());
      dispatch(baseApi.util.resetApiState());
      router.replace("/login");
    } catch {
      setError(true);
    }
  }
  const active = officeMemberships.find((m) => m.organizationId === activeId);
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/80 px-3 backdrop-blur md:px-4">
      <button
        onClick={onMenu}
        className="lg:hidden"
        aria-label="Toggle navigation"
      >
        <Menu className="size-4" />
      </button>
      <div className="flex items-center gap-2">
        <div className="grid size-7 place-items-center rounded-lg bg-primary/10 text-primary">
          <Building2 className="size-4" />
        </div>
        <div className="min-w-0">
          <select
            aria-label="Organization"
            className="block max-w-40 truncate bg-transparent text-sm font-medium"
            value={activeId ?? ""}
            onChange={(e) => {
              const m = officeMemberships.find(
                (m) => m.organizationId === e.target.value,
              );
              if (m)
                dispatch(
                  setActiveOrganization({
                    id: m.organizationId,
                    name: m.organization.name,
                  }),
                );
            }}
          >
            {officeMemberships.map((m) => (
              <option key={m.id} value={m.organizationId}>
                {m.organization.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-muted-foreground">Organization</p>
        </div>
      </div>
      {activeId && <LocationSelector key={activeId} organizationId={activeId} owner={active?.role === "OWNER"} />}
      <button
        disabled
        title="Global search not implemented"
        className="ml-auto hidden h-9 w-56 items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm text-muted-foreground md:flex"
      >
        <Search className="size-3.5" />
        <span className="flex-1 text-left">Search...</span>
        <kbd className="rounded border px-1 text-xs">⌘K</kbd>
      </button>
      <button
        aria-label="Toggle theme"
        onClick={() => {
          document.documentElement.classList.toggle("theme-light", !light);
          setLight(!light);
        }}
        className="ml-auto grid size-9 place-items-center rounded-md hover:bg-accent md:ml-0"
      >
        {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
      </button>
      <button
        disabled
        title="Notifications not implemented"
        className="grid size-9 place-items-center"
      >
        <Bell className="size-4" />
      </button>
      <button
        disabled
        title="Work orders not implemented"
        className="hidden h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground sm:flex"
      >
        <Plus className="size-4" />
        Create Work Order
      </button>
      <div className="mx-1 h-5 w-px bg-border" />
      <details className="relative">
        <summary className="flex cursor-pointer list-none items-center gap-2">
          <span className="grid size-6 place-items-center rounded-full border bg-primary/10 text-xs text-primary">
            {session.user.firstName[0]}
            {session.user.lastName[0]}
          </span>
          <span className="hidden text-xs sm:block">
            {session.user.firstName} {session.user.lastName}
            <span className="block text-muted-foreground">
              {active?.role.toLowerCase()}
            </span>
          </span>
          <ChevronDown className="size-3 text-muted-foreground" />
        </summary>
        <div className="absolute right-0 top-full mt-2 w-40 rounded-lg border bg-popover p-2 shadow-lg">
          <Link href="/account/security" className="block rounded px-3 py-2 text-sm hover:bg-accent">
            Account Security
          </Link>
          <button
            disabled={isLoading}
            onClick={signOut}
            className="w-full rounded px-3 py-2 text-left text-sm hover:bg-accent"
          >
            Sign out
          </button>
          {error && (
            <p role="alert" className="text-xs text-destructive">
              Sign out failed
            </p>
          )}
        </div>
      </details>
    </header>
  );
}
