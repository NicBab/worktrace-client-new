"use client";

import { FormDialog } from "@/components/ui/FormDialog";
import { RecordFields } from "@/components/ui/RecordPanel";
import type { AuditLogEvent } from "../audit-log.types";

export function AuditLogDetailDialog({
  event,
  onClose,
}: {
  event: AuditLogEvent;
  onClose: () => void;
}) {
  return (
    <FormDialog
      title="Record details"
      description="Full record details"
      className="max-w-3xl"
      onClose={onClose}
    >
      <div className="-mx-4 mt-3">
        <RecordFields
          fields={[
            { label: "USER NAME", value: event.userName },
            { label: "ACTION", value: event.action },
            { label: "MODULE", value: event.module },
            { label: "ENTITY TYPE", value: event.entityType },
            { label: "ENTITY ID", value: event.entityId },
            {
              label: "CREATED AT",
              value: new Date(event.createdAt).toLocaleString("en-US"),
            },
            { label: "IP ADDRESS", value: event.ipAddress },
            { label: "DEVICE", value: event.device },
            { label: "METADATA", value: event.metadata, wide: true },
          ]}
        />
      </div>
    </FormDialog>
  );
}
