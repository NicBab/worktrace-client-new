import { History } from "lucide-react";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { AssetAssignment } from "../assets.types";
import { assetLabel } from "../assets.utils";

const columns: TableColumn<AssetAssignment>[] = [
  { key: "assignmentType", header: "Type", render: (row) => assetLabel(row.assignmentType) },
  { key: "assignedToName", header: "Assigned To", render: (row) => row.assignedToName || "—" },
  { key: "assignedByName", header: "By", render: (row) => row.assignedByName || "—" },
  { key: "startedAt", header: "Started", render: (row) => formatDateLabel(row.startedAt ?? "") },
  {
    key: "endedAt",
    header: "Ended",
    render: (row) =>
      row.endedAt ? formatDateLabel(row.endedAt) : <span className="text-xs text-primary">Active</span>,
  },
  {
    key: "endReason",
    header: "Reason",
    render: (row) => row.endReason ? assetLabel(row.endReason) : "—"
  },
];

export function AssetAssignmentHistory({
  assignments,
}: {
  assignments?: readonly AssetAssignment[];
}) {
  return (
    <section className="wt-surface overflow-hidden">
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Assignment History</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Complete record — never overwritten.
        </p>
      </header>
      {assignments?.length ? (
        <DataTable columns={columns} data={[...assignments]} empty={null} />
      ) : (
        <RecordEmpty
          icon={<History className="size-5" />}
          message={assignments ? "No assignments yet" : "Assignment history is not available"}
          detail={assignments ? "This asset has not been assigned to anyone yet." : undefined}
        />
      )}
    </section>
  );
}
