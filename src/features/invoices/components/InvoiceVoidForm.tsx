import { useState } from "react";
import { Ban } from "lucide-react";
import { SectionCard, compactField } from "@/components/ui/WorkspaceTable";
import { recordOutline } from "@/components/ui/RecordPanel";

export function InvoiceVoidForm({ onVoid }: { onVoid: () => void }) {
  const [reason, setReason] = useState("");
  return (
    <SectionCard title="Void Invoice">
      <form
        className="space-y-3 p-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (reason.trim()) onVoid();
        }}
      >
        <p className="text-xs text-muted-foreground">
          Requires a reason. A voided invoice remains visible and auditable.
        </p>
        <div className="flex flex-wrap gap-2">
          <input
            aria-label="Reason for voiding"
            placeholder="Reason for voiding..."
            required
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className={`${compactField} min-w-40 flex-1`}
          />
          <button
            type="submit"
            disabled={!reason.trim()}
            className={`${recordOutline} bg-destructive/10 text-destructive hover:bg-destructive/20`}
          >
            <Ban className="size-4" /> Void Invoice
          </button>
        </div>
      </form>
    </SectionCard>
  );
}
