import { Panel } from "@/components/ui/ReportEditorUI";
import { formatDateLabel } from "@/lib/date";
import type { ToolReturnRecord } from "@/features/tool-checkout/tool-checkout.types";

export function ToolReturnHistory({
  records,
}: {
  records: readonly ToolReturnRecord[];
}) {
  return (
    <Panel title="Return history">
      {records.length ? (
        <div className="divide-y divide-border">
          {records.slice(0, 10).map((record) => (
            <div
              key={record.id}
              className="flex items-center justify-between gap-3 px-4 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm">{record.assetName}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {record.assetNumber}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs capitalize">
                  {record.status} · {record.returnCondition}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  {formatDateLabel(record.actualReturnAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">
          No returned tools yet.
        </p>
      )}
    </Panel>
  );
}
