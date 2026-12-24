import { AuditLogView } from "@/features/audit-log/components/AuditLogView";

export default async function AuditLogPage() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_AUDIT_LOG_PREVIEW === "true"
  ) {
    const { auditLogPreview } = await import("@/fixtures/audit-log-preview");
    return <AuditLogView previewEvents={auditLogPreview} />;
  }

  return <AuditLogView />;
}
