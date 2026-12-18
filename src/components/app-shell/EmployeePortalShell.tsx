"use client";
import Link from "next/link";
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
    <div className="min-h-dvh bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-sidebar/95 backdrop-blur">
        <div className="flex h-14 w-full items-center gap-3 px-4 lg:px-6">
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-md hover:bg-accent lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
            <HardHat className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">
              WorkTrace
            </p>
            <p className="truncate text-xs leading-tight text-muted-foreground">
              Employee Portal · {member.organization.name}
            </p>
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
      {menuOpen && (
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
      )}
      <div className="grid w-full gap-5 px-4 py-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-6">
        <nav
          aria-label="Employee portal"
          className="hidden lg:sticky lg:top-[4.75rem] lg:block lg:self-start"
        >
          <div className="flex gap-1 overflow-x-auto lg:flex-col">
            {navigation.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${pathname === href ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}
              >
                <Icon className="size-4 shrink-0" />
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <main className="min-w-0 wt-animate-in">{children}</main>
      </div>
    </div>
  );
}
