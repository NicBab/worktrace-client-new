import { SectionCard } from "@/components/ui/WorkspaceTable";

export function InvoiceMessageFields({ disabled }: { disabled: boolean }) {
  const fieldClass =
    "block w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm wt-focus-ring";
  return (
    <SectionCard title="Messages">
      <fieldset disabled={disabled} className="min-w-0 space-y-4 p-4">
        <label className="block space-y-1.5 text-sm font-medium">
          <span>Customer Message</span>
          <textarea name="customerMessage" rows={3} className={fieldClass} />
        </label>
        <label className="block space-y-1.5 text-sm font-medium">
          <span>Internal Notes</span>
          <textarea name="internalNotes" rows={3} className={fieldClass} />
        </label>
      </fieldset>
    </SectionCard>
  );
}
