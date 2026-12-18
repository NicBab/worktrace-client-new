"use client";
import { useState, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CustomerPortalWorkspace } from "@/components/app-shell/CustomerPortalWorkspace";
import { EmployeePortalShell } from "@/components/app-shell/EmployeePortalShell";
import { AppSidebar } from "./AppSidebar";
import { WorkspaceFrame } from "./WorkspaceFrame";
import { AppTopbar } from "./AppTopbar";
import { useAppDispatch } from "@/store/hooks";
import { setActiveOrganization } from "@/store/slices/workspaceSlice";
import type { AuthenticationResult } from "@/features/auth/auth.types";
export function AppShell({
  children,
  session,
}: {
  children: ReactNode;
  session: AuthenticationResult;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();
  useEffect(() => {
    const m = session.memberships.find((m) =>
      ["OWNER", "ADMIN", "MANAGER", "ACCOUNTING"].includes(m.role),
    );
    if (m)
      dispatch(
        setActiveOrganization({
          id: m.organizationId,
          name: m.organization.name,
        }),
      );
  }, [dispatch, session]);
  if (pathname === "/portal")
    return <CustomerPortalWorkspace session={session} />;
  if (pathname === "/employee" || pathname.startsWith("/employee/"))
    return (
      <EmployeePortalShell session={session}>{children}</EmployeePortalShell>
    );
  return (
    <WorkspaceFrame
      sidebar={<AppSidebar onNavigate={() => setOpen(false)} />}
      topbar={
        <AppTopbar session={session} onMenu={() => setOpen((v) => !v)} />
      }
      mobileNavigation={
        open && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <AppSidebar onNavigate={() => setOpen(false)} />
            <button
              className="flex-1 bg-black/50"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
            />
          </div>
        )
      }
    >
      {children}
    </WorkspaceFrame>
  );
}
