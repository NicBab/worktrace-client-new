import { FilePlus } from "lucide-react";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import {
  SectionCard,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import type { ChangeOrderLine } from "../change-orders.types";

const columns: TableColumn<ChangeOrderLine>[] = [
  { key: "type", header: "Type", render: (r) => r.type },
  { key: "description", header: "Description", render: (r) => r.description },
  {
    key: "quantity",
    header: "Qty",
    className: "text-right",
    render: (r) => r.quantity,
  },
  {
    key: "unitPrice",
    header: "Unit Price",
    className: "text-right whitespace-nowrap",
    render: (r) => formatCurrency(r.unitPrice),
  },
  {
    key: "amount",
    header: "Ext. Price",
    className: "text-right whitespace-nowrap",
    render: (r) => formatCurrency(r.amount),
  },
];

export function ChangeOrderLines({
  lines,
}: {
  lines?: readonly ChangeOrderLine[];
}) {
  return (
    <SectionCard title="Change Order Lines">
      {lines?.length ? (
        <DataTable data={[...lines]} columns={columns} empty={null} />
      ) : (
        <div className="flex min-h-56 items-center justify-center">
          <RecordEmpty
            icon={<FilePlus className="size-5" />}
            message={
              lines ? "No lines" : "Change order lines are not available"
            }
          />
        </div>
      )}
    </SectionCard>
  );
}
