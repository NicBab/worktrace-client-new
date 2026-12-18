"use client";
import Link from "next/link";
import { WorkspaceFrame } from "@/components/app-shell/WorkspaceFrame";
import { PortalSidebar } from "@/components/app-shell/PortalSidebar";
import { usePathname } from "next/navigation";
import {
  HardHat,
  UserRound,
  Home,
  ClipboardList,
  FileText,
  FolderOpen,
  Wallet,
  Wrench,
  Clock,
  ArrowLeft,
  Menu,
  X,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import { useEmployeeWorkspace } from "@/features/auth/hooks/useEmployeeWorkspace";
const navigation = [
  { label: "Home", href: "/employee", icon: Home },
  { label: "My Work", href: "/employee/work", icon: ClipboardList },
  { label: "Reports", href: "/employee/reports", icon: FileText },
  { label: "Documents", href: "/employee/documents", icon: FolderOpen },
  { label: "Expenses", href: "/employee/expenses", icon: Wallet },
  { label: "Tools", href: "/employee/tools", icon: Wrench },
  { label: "Time & Pay", href: "/employee/pay", icon: Clock },
  { label: "Profile", href: "/employee/profile", icon: UserRound },
];
export function EmployeePortalShell({
  session,
  children,
}: {
  session: AuthenticationResult;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  const { member } = useEmployeeWorkspace(session);
  if (!member)
    return (
      <main className="p-8">
        Employee portal access required.{" "}
        <Link className="text-primary" href="/dashboard">
          Return to office
        </Link>
      </main>
    );
  return (
    <WorkspaceFrame
      sidebar={
        <PortalSidebar label="Employee portal">
          {navigation.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`group flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium ${pathname === href ? "bg-primary/10 text-primary" : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"}`}
            >
              <Icon className="size-4 shrink-0" />
              <span className="flex-1 truncate">{label}</span>
            </Link>
          ))}
        </PortalSidebar>
      }
      topbar={
        <header className="sticky top-0 z-30 shrink-0 border-b border-border bg-background lg:h-14">
          <div className="flex h-14 w-full items-center gap-3 px-4 lg:h-full">
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-accent lg:hidden"
            >
              {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                <HardHat className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight">
                  <span className="lg:hidden">WorkTrace</span>
                  <span className="hidden lg:inline">
                  {member.organization.name}
                </span>
                </p>
                <p className="truncate text-xs leading-tight text-muted-foreground">
                  <span className="lg:hidden">Employee Portal · {member.organization.name}</span>
                  <span className="hidden lg:inline">Employee Portal · Management</span>
                </p>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden text-xs text-muted-foreground sm:inline">
                {session.user.firstName} {session.user.lastName} · Management
              </span>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="size-3.5" /> Office
              </Link>
            </div>
          </div>
        </header>
      }
      mobileNavigation={
        menuOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <aside className="flex h-dvh w-60 max-w-[85vw] shrink-0 flex-col overflow-y-auto border-r border-border bg-background p-3">
              <div className="mb-4 flex items-center justify-between px-2">
                <span className="text-sm font-semibold">Employee Portal</span>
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
                aria-label="Employee portal mobile navigation"
                className="flex flex-col gap-1"
              >
                {navigation.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium ${pathname === href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
                  >
                    <Icon className="size-4 shrink-0" />
                    {label}
                  </Link>
                ))}
              </nav>
            </aside>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setMenuOpen(false)}
              className="flex-1 bg-black/50"
            />
          </div>
        )
      }
      contentClassName="wt-animate-in"
    >
      {children}
    </WorkspaceFrame>
  );
}
