import Link from "next/link";
import { Radio } from "lucide-react";
import { SectionCard, UserAvatar } from "@/components/ui/WorkspaceTable";
import { RecordBadge } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type {
  DashboardActivityItem,
  DashboardFieldMember,
} from "../dashboard.types";

export function DashboardActivity({
  activity,
  fieldStatus,
}: {
  activity?: readonly DashboardActivityItem[];
  fieldStatus?: readonly DashboardFieldMember[];
}) {
  return (
    <div className="grid min-w-0 gap-4 xl:grid-cols-3">
      <SectionCard title="Recent Activity" className="min-w-0 xl:col-span-2">
        <div className="min-h-[220px] max-h-80 xl:min-h-80 overflow-y-auto p-4">
          {activity?.length ? (
            <ol>
              {activity.map((item) => (
                <li
                  key={item.id}
                  className="group relative flex gap-3 pb-4 last:pb-0"
                >
                  <span
                    className="absolute bottom-0 left-4 top-8 w-px bg-border group-last:hidden"
                    aria-hidden="true"
                  />
                  <span className="relative grid size-8 shrink-0 place-items-center rounded-lg border border-border bg-muted/30 text-muted-foreground">
                    <Radio className="size-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 pt-1">
                    <Link
                      href="/work-orders"
                      className="break-words text-sm hover:text-primary wt-focus-ring"
                    >
                      {item.workOrderNumber} — {item.title} (
                      {item.status.replace(/_/g, " ")})
                    </Link>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {formatDateLabel(item.updatedAt)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="py-4 text-center text-xs text-muted-foreground">
              {activity
                ? "No recent activity."
                : "Business data not connected yet."}
            </p>
          )}
        </div>
      </SectionCard>
      <SectionCard title="Field Status" className="min-w-0">
        <div className="min-h-[220px] max-h-80 xl:min-h-80 overflow-y-auto p-4">
          {fieldStatus?.length ? (
            fieldStatus.map((member) => (
              <div
                key={member.id}
                className="flex flex-wrap items-center gap-3 border-b border-border py-3 first:pt-0 last:border-b-0"
              >
                <UserAvatar
                  firstName={member.name.split(" ")[0] ?? ""}
                  lastName={member.name.split(" ").slice(1).join(" ")}
                  email=""
                />
                <div className="min-w-0 flex-1">
                  <p className="break-words text-sm font-medium">
                    {member.name}
                  </p>
                  <p className="mt-1 break-words text-xs text-muted-foreground">
                    {member.workOrderNumber}
                  </p>
                </div>
                <RecordBadge status={member.status} />
              </div>
            ))
          ) : (
            <p className="py-4 text-center text-xs text-muted-foreground">
              {fieldStatus
                ? "No technicians in the field today."
                : "Business data not connected yet."}
            </p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
