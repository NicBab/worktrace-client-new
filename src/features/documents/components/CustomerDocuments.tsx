import { ChevronDown, FolderOpen } from "lucide-react";
import {
  EmptyState,
  SectionCard,
  compactField,
} from "@/components/ui/WorkspaceTable";

export function CustomerDocuments() {
  return (
    <SectionCard>
      <header className="flex flex-col gap-3 border-b border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-sm font-medium">Customer documents</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Engineering documentation, job requirements, and files shared with
            the selected customer.
          </p>
        </div>
        <div className="relative w-full min-w-0 sm:w-[200px] sm:shrink-0">
          <select
            aria-label="Select customer"
            defaultValue=""
            className={`${compactField} h-8! w-full appearance-none pr-9 text-xs!`}
          >
            <option value="">Select customer</option>
            <option disabled>Customer data is not connected yet.</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>
      </header>
      <EmptyState
        icon={FolderOpen}
        title="Select a customer"
        description="Choose a customer to view their documents and job requirements."
      />
    </SectionCard>
  );
}
