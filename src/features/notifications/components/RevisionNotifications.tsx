"use client";
import Link from "next/link";
import { Clock, FileText, ShieldCheck } from "lucide-react";
import { useEmployeeRevisions } from "@/features/notifications/hooks/useEmployeeRevisions";
import { revisionAge } from "@/lib/date";

export function RevisionNotifications({ onOpen }: { onOpen: () => void }) {
  const rows = useEmployeeRevisions();
  return (
    <div>
      {rows.length === 0 && (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">
          No reports or timesheets need revision.
        </p>
      )}
      {rows.map((row) => {
        const Icon =
          row.type === "Timesheet"
            ? Clock
            : row.type === "Safety Report"
              ? ShieldCheck
              : FileText;
        return (
          <Link
            key={row.id}
            href={row.href}
            onClick={onOpen}
            className="flex gap-3 border-b border-border px-4 py-5 hover:bg-accent/30"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-amber-500/10 text-amber-400">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium">{row.number} needs revision</p>
              <p className="mt-1 text-sm text-muted-foreground">{row.reason}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {revisionAge(row.updatedAt)}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
