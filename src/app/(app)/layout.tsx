"use client";
import type { ReactNode } from "react";
import { AppShell } from "@/components/app-shell/AppShell";
import { RequireOfficeSession } from "@/features/auth/components/RequireOfficeSession";
export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <RequireOfficeSession>
      {(session) => <AppShell session={session}>{children}</AppShell>}
    </RequireOfficeSession>
  );
}
