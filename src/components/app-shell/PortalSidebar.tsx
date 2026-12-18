import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";

type PortalSidebarProps = {
  label: string;
  children: ReactNode;
};

export function PortalSidebar({ label, children }: PortalSidebarProps) {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-14 shrink-0 items-center border-b border-sidebar-border px-3">
        <Logo />
      </div>
      <nav
        aria-label={label}
        className="flex-1 space-y-2 overflow-y-auto px-2 py-3"
      >
        <div className="space-y-0.5 pb-1">{children}</div>
      </nav>
    </aside>
  );
}
