"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { formatDateLabel } from "@/lib/date";
import type { OfficeDashboardData } from "../dashboard.types";
import { DashboardMetrics } from "./DashboardMetrics";
import { DashboardWorkOrders } from "./DashboardWorkOrders";
import { DashboardAttention } from "./DashboardAttention";
import { DashboardActivity } from "./DashboardActivity";

export function OfficeDashboard({
  firstName,
  organizationName,
  data,
  now = new Date(),
}: {
  firstName?: string;
  organizationName: string;
  data?: OfficeDashboardData;
  now?: Date;
}) {
  const hour = now.getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <section className="space-y-6 wt-animate-in">
      <PageHeader
        title={`${greeting}, ${firstName?.trim() || "there"}`}
        description={`${organizationName} · ${formatDateLabel(
          now.toISOString(),
          {
            weekday: "long",
            month: "long",
            day: "numeric",
          },
        )}`}
        breadcrumbs={["Dashboard"]}
      />
      <DashboardMetrics metrics={data?.metrics} />
      <div className="grid min-w-0 items-start gap-4 xl:grid-cols-3">
        <DashboardWorkOrders items={data?.todayWorkOrders} />
        <DashboardAttention
          approvals={data?.pendingApprovals}
          approvalCount={data?.pendingApprovalCount}
          conflicts={data?.conflictAlerts}
        />
      </div>
      <DashboardActivity
        activity={data?.recentActivity}
        fieldStatus={data?.fieldStatus}
      />
    </section>
  );
}
