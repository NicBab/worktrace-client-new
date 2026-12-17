"use client";
import { useState, useRef } from "react";
import { previewJobs, previewRecords } from "@/fixtures/report-preview";
import { previewEnabled } from "@/config/report-preview";
import { dateKey } from "@/lib/date";
import type {
  EmployeeReport,
  ReportGateway,
} from "@/features/reports/report.types";
export function useEmployeeReports(): ReportGateway {
  const [records, setRecords] = useState<EmployeeReport[]>(() =>
    previewEnabled ? previewRecords : [],
  );
  const sequence = useRef(100);
  if (!previewEnabled) return { records: [], jobs: [], connected: false };
  return {
    records,
    jobs: previewJobs,
    connected: true,
    createDraft: async (kind, job) => {
      const n = ++sequence.current;
      const draft: EmployeeReport = {
        id: `preview-${kind}-${n}`,
        kind,
        number: `${kind === "dlr" ? "DLR" : "JSA"}-2026-${String(n).padStart(5, "0")}`,
        job: job.number,
        jobName: job.name,
        customer: job.customer,
        site: job.site,
        workDate: dateKey(new Date()),
        hours: 0,
        status: "Draft",
      };
      setRecords((old) => [draft, ...old]);
      return draft;
    },
    deleteDraft: async (id) => {
      setRecords((old) =>
        old.filter((r) => r.id !== id || r.status !== "Draft"),
      );
    },
  };
}
