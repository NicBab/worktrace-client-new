"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HardHat, Home, ClipboardList, FileText, Wallet, Wrench, Clock, ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import type { AuthenticationResult } from "@/features/auth/auth.types";
const navigation = [
  { label: "Home", href: "/employee", icon: Home },
  { label: "My Work", href: "/employee/work", icon: ClipboardList },
  { label: "Reports", href: "/employee/reports", icon: FileText },
  { label: "Expenses", href: "/employee/expenses", icon: Wallet },
  { label: "Tools", href: "/employee/tools", icon: Wrench },
  { label: "Time & Pay", href: "/employee/pay", icon: Clock },
];
export function EmployeePortalShell({ session, children }: { session: AuthenticationResult; children: ReactNode }) {
  const pathname = usePathname();
  const member = session.memberships.find(m => ["OWNER", "ADMIN", "MANAGER", "ACCOUNTING"].includes(m.role));
  if (!member || !["OWNER", "ADMIN", "MANAGER"].includes(member.role)) return <main className="p-8">Employee portal access required. <Link className="text-primary" href="/dashboard">Return to office</Link></main>;
  return <div className="min-h-dvh bg-background">
    <header className="sticky top-0 z-30 border-b border-border bg-sidebar/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 lg:px-6">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground"><HardHat className="size-4" /></span>
        <div className="min-w-0"><p className="truncate text-sm font-semibold leading-tight">WorkTrace</p><p className="truncate text-xs leading-tight text-muted-foreground">Employee Portal · {member.organization.name}</p></div>
        <div className="ml-auto flex items-center gap-2"><span className="hidden text-xs text-muted-foreground sm:inline">{session.user.firstName} {session.user.lastName} · Management</span><Link href="/dashboard" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"><ArrowLeft className="size-3.5" /> Office</Link></div>
      </div>
    </header>
    <div className="mx-auto grid max-w-7xl gap-5 px-4 py-5 lg:grid-cols-[240px_minmax(0,1fr)] lg:px-6">
      <nav aria-label="Employee portal" className="lg:sticky lg:top-[4.75rem] lg:self-start"><div className="flex gap-1 overflow-x-auto lg:flex-col">{navigation.map(({label,href,icon:Icon}) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${pathname === href ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"}`}><Icon className="size-4 shrink-0" />{label}</Link>)}</div></nav>
      <main className="min-w-0 wt-animate-in">{children}</main>
    </div>
  </div>;
}
