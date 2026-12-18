import { ClipboardList } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";

export function EmployeePurchaseOrders() {
  return (
    <SectionCard>
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Purchase Orders</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Requests you sent to the office for acceptance.
        </p>
      </header>
      <div className="flex flex-col items-center px-4 py-10 text-center text-muted-foreground">
        <ClipboardList className="mb-2 size-6" aria-hidden="true" />
        <p className="text-sm">No purchase orders yet.</p>
      </div>
    </SectionCard>
  );
}
