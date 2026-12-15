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
  ChevronsUpDown,
  Check,
  User,
  Settings,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { LocationSelector } from "@/features/locations/LocationControls";
import { useState, useEffect, useRef } from "react";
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
  const [menu, setMenu] = useState<"organization" | "user" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const organizationRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (
        !organizationRef.current?.contains(e.target as Node) &&
        !userRef.current?.contains(e.target as Node)
      )
        setMenu(null);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setMenu(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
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
    <header
      ref={headerRef}
      className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/80 px-3 backdrop-blur md:px-4"
    >
      <button
        onClick={onMenu}
        className="lg:hidden"
        aria-label="Toggle navigation"
      >
        <Menu className="size-4" />
      </button>
      <div className="flex min-w-0 flex-1 items-center gap-1 md:flex-none md:gap-2">
        <div ref={organizationRef} className="relative min-w-0">
          <button
            type="button"
            aria-expanded={menu === "organization"}
            onClick={() =>
              setMenu(menu === "organization" ? null : "organization")
            }
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
              <Building2 className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block max-w-[20vw] truncate text-sm font-medium md:max-w-36">
                {active?.organization.name ?? "Select organization"}
              </span>
              <span className="block text-xs text-muted-foreground">
                Organization
              </span>
            </span>
            <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
          </button>
          {menu === "organization" && (
            <div className="absolute left-0 top-full z-50 mt-2 w-72 max-w-[90vw] rounded-xl border border-border bg-popover shadow-xl">
              <p className="px-4 pb-1 pt-3 text-xs font-semibold text-muted-foreground">
                Your organizations
              </p>
              <div className="max-h-72 overflow-y-auto p-2">
                {officeMemberships.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    onClick={() => {
                      dispatch(
                        setActiveOrganization({
                          id: m.organizationId,
                          name: m.organization.name,
                        }),
                      );
                      setMenu(null);
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left hover:bg-accent"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-border bg-muted/40 text-muted-foreground">
                      <Building2 className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">
                        {m.organization.name}
                      </span>
                      <span className="block text-xs capitalize text-muted-foreground">
                        {m.role.toLowerCase()}
                      </span>
                    </span>
                    {m.organizationId === activeId && (
                      <Check className="size-4 shrink-0 text-primary" />
                    )}
                  </button>
                ))}
              </div>
              <div className="border-t border-border p-2">
                <button
                  type="button"
                  disabled
                  title="Organization creation is not implemented"
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-sm text-muted-foreground disabled:cursor-not-allowed"
                >
                  <Plus className="size-5" />
                  Create organization
                </button>
              </div>
            </div>
          )}
        </div>
        {active && (
          <>
            <div className="h-8 w-px shrink-0 bg-border" aria-hidden="true" />
            <LocationSelector
              key={active.organizationId}
              organizationId={active.organizationId}
              owner={active.role === "OWNER"}
            />
          </>
        )}
      </div>
      <button
        disabled
        title="Global search not implemented"
        className="ml-auto hidden h-9 w-56 items-center gap-2 rounded-lg border border-border bg-muted/30 px-3 text-sm text-muted-foreground xl:flex"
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
        className="ml-auto grid size-9 place-items-center rounded-md hover:bg-accent xl:ml-0"
      >
        {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
      </button>
      <button
        disabled
        title="Notifications not implemented"
        className="hidden size-9 place-items-center sm:grid"
      >
        <Bell className="size-4" />
      </button>
      <button
        disabled
        title="Work orders not implemented"
        className="hidden h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground xl:flex"
      >
        <Plus className="size-4" />
        Create Work Order
      </button>
      <div className="mx-1 h-5 w-px bg-border" />
      <div ref={userRef} className="relative shrink-0">
        <button
          type="button"
          aria-label="User menu"
          aria-expanded={menu === "user"}
          onClick={() => setMenu(menu === "user" ? null : "user")}
          className="flex items-center gap-2 rounded-lg px-2 py-1 text-left hover:bg-accent"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10 text-xs uppercase text-primary">
            {session.user.firstName[0]}
            {session.user.lastName[0]}
          </span>
          <span className="hidden sm:block">
            <span className="block max-w-36 truncate text-sm font-medium">
              {session.user.firstName} {session.user.lastName}
            </span>
            <span className="block text-xs capitalize text-muted-foreground">
              {active?.role.toLowerCase()}
            </span>
          </span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </button>
        {menu === "user" && (
          <div className="absolute right-0 top-full z-50 mt-2 w-64 max-w-[90vw] rounded-xl border border-border bg-popover shadow-xl">
            <div className="flex items-center gap-3 border-b border-border p-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-primary/20 bg-primary/10 text-xs uppercase text-primary">
                {session.user.firstName[0]}
                {session.user.lastName[0]}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {session.user.firstName} {session.user.lastName}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {session.user.email}
                </p>
              </div>
            </div>
            <div className="space-y-1 p-2">
              <button
                disabled
                title="Profile is not implemented"
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm disabled:text-muted-foreground"
              >
                <User className="size-4" />
                Profile
              </button>
              <button
                disabled
                title="Company settings are not implemented"
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm disabled:text-muted-foreground"
              >
                <Settings className="size-4" />
                Company settings
              </button>
              <button
                disabled
                title="Roles and permissions settings are not implemented"
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm disabled:text-muted-foreground"
              >
                <ShieldCheck className="size-4" />
                Roles &amp; permissions
              </button>
              <Link
                href="/account/security"
                onClick={() => setMenu(null)}
                className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm hover:bg-accent"
              >
                <ShieldCheck className="size-4" />
                Account security
              </Link>
            </div>
            <div className="border-t border-border p-2">
              <button
                disabled={isLoading}
                onClick={signOut}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm text-destructive hover:bg-accent"
              >
                <LogOut className="size-4" />
                Log out
              </button>
              {error && (
                <p role="alert" className="px-2 text-xs text-destructive">
                  Sign out failed
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
