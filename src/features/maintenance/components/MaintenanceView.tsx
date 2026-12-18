"use client";

import { useState } from "react";
import { Calendar, ClipboardCheck, Wrench } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTabs } from "@/components/ui/SectionTabs";
import type {
  CompletedMaintenanceRecord,
  MaintenanceSchedule,
  MaintenanceSelection,
} from "../maintenance.types";
import { MaintenanceCompletedTable } from "./MaintenanceCompletedTable";
import { MaintenanceMetrics } from "./MaintenanceMetrics";
import { MaintenanceRecordDialog } from "./MaintenanceRecordDialog";
import { MaintenanceScheduleTable } from "./MaintenanceScheduleTable";

const tabs = [
  { key: "schedules", label: "Schedules", icon: Calendar },
  { key: "records", label: "Completed Records", icon: ClipboardCheck },
] as const;

type MaintenanceTab = (typeof tabs)[number]["key"];

export function MaintenanceView({
  schedules,
  records,
  preview = false,
}: {
  schedules?: readonly MaintenanceSchedule[];
  records?: readonly CompletedMaintenanceRecord[];
  preview?: boolean;
}) {
  const [tab, setTab] = useState<MaintenanceTab>("schedules");
  const [selection, setSelection] = useState<MaintenanceSelection | null>(null);

  return (
    <section className="space-y-6">
      <PageHeader
        title="Maintenance"
        description="Track preventive maintenance schedules and completed service records across all assets."
        breadcrumbs={[]}
        icon={<Wrench className="size-4" />}
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only.
        </p>
      )}
      <MaintenanceMetrics schedules={schedules} records={records} />
      <div className="space-y-3">
        <SectionTabs
          tabs={tabs}
          value={tab}
          onChange={setTab}
          label="Maintenance views"
        />
        <div hidden={tab !== "schedules"}>
          <MaintenanceScheduleTable
            schedules={schedules}
            onOpen={(entry) => setSelection({ kind: "schedule", entry })}
          />
        </div>
        <div hidden={tab !== "records"}>
          <MaintenanceCompletedTable
            records={records}
            onOpen={(entry) => setSelection({ kind: "record", entry })}
          />
        </div>
      </div>
      {selection && (
        <MaintenanceRecordDialog
          selection={selection}
          onClose={() => setSelection(null)}
        />
      )}
    </section>
  );
}
