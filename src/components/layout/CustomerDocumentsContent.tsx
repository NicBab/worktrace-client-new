"use client";
import { useState } from "react";
import { FolderOpen, FileText, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { CustomerDocumentList } from "@/features/documents/components/CustomerDocumentList";
import { CustomerReportList } from "@/features/reports/components/CustomerReportList";
import { CustomerReportDetail } from "@/features/reports/components/CustomerReportDetail";
import type {
  CustomerReport,
  CustomerSignature,
} from "@/features/reports/customer-reports.types";
import type { CustomerDocument } from "@/features/documents/customer-documents.types";
const tabs = [
  { key: "documents", label: "Documents", icon: FolderOpen },
  { key: "labor", label: "Daily Labor Reports", icon: FileText },
  { key: "safety", label: "Job Safety Reports", icon: ShieldCheck },
] as const;
export function CustomerDocumentsContent({
  documents,
  labor,
  safety,
  initialTab = "documents",
  onBack,
  onOpenDocument,
  onView,
  onDownload,
  onPrint,
  onSign,
}: {
  documents?: readonly CustomerDocument[];
  labor?: readonly CustomerReport[];
  safety?: readonly CustomerReport[];
  initialTab?: "documents" | "labor" | "safety";
  onBack?: () => void;
  onOpenDocument?: (id: string) => void;
  onView?: (id: string) => void;
  onDownload?: (id: string) => void;
  onPrint?: (id: string) => void;
  onSign?: (id: string, signature: CustomerSignature) => Promise<void>;
}) {
  const [tab, setTab] = useState(initialTab);
  const [selected, setSelected] = useState<string | null>(null);
  const report = (tab === "labor" ? labor : safety)?.find(
    (r) => r.id === selected,
  );
  if (report)
    return (
      <CustomerReportDetail
        report={report}
        onBack={() => setSelected(null)}
        onView={onView ? () => onView(report.id) : undefined}
        onDownload={onDownload ? () => onDownload(report.id) : undefined}
        onPrint={onPrint ? () => onPrint(report.id) : undefined}
        onSign={
          onSign ? (signature) => onSign(report.id, signature) : undefined
        }
      />
    );
  return (
    <div className="max-w-5xl space-y-4">
      <PageHeader
        title="Documents"
        description="View shared documents, review reports, and sign off as the customer representative"
        breadcrumbs={[]}
        icon={<FolderOpen className="size-4" />}
        onBack={onBack}
      />
      <SectionTabs
        tabs={tabs}
        value={tab}
        onChange={(v) => {
          setTab(v);
          setSelected(null);
        }}
        label="Document sections"
      />
      {tab === "documents" ? (
        <CustomerDocumentList
          documents={documents}
          onOpenDocument={onOpenDocument}
        />
      ) : (
        <CustomerReportList
          key={tab}
          kind={tab}
          items={tab === "labor" ? labor : safety}
          onOpen={setSelected}
        />
      )}
    </div>
  );
}
