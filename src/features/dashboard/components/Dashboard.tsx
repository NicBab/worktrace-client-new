"use client";
import { useAppSelector } from "@/store/hooks";
export function Dashboard() {
  const name = useAppSelector(
    (state) => state.workspace.activeOrganizationName,
  );
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {name ?? "Your workspace"}
        </p>
      </div>
      <div className="wt-surface p-6">
        <h2 className="font-semibold">Workspace foundation</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Business modules and dashboard metrics are not implemented in this
          foundation. No sample operational data is displayed.
        </p>
      </div>
    </section>
  );
}
