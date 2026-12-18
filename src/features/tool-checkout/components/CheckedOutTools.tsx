import { CalendarClock, Undo2, Wrench } from "lucide-react";
import { Panel, outline } from "@/components/ui/ReportEditorUI";
import { formatDateLabel } from "@/lib/date";
import type { OpenToolCheckout } from "@/features/tool-checkout/tool-checkout.types";

export function CheckedOutTools({
  checkouts,
  onReturn,
}: {
  checkouts: readonly OpenToolCheckout[];
  onReturn: (id: string) => void;
}) {
  return (
    <Panel title="Checked out to me" subtitle={`${checkouts.length} open`}>
      {checkouts.length === 0 ? (
        <p className="px-4 py-8 text-center text-sm text-muted-foreground">
          Nothing checked out.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {checkouts.map((checkout) => (
            <div
              key={checkout.id}
              className="flex items-center gap-3 px-4 py-3"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <Wrench className="size-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {checkout.assetName}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  {checkout.assetNumber}
                </p>
                <p className="mt-0.5 inline-flex flex-wrap items-center gap-1 text-[11px] text-muted-foreground">
                  <CalendarClock className="size-3" aria-hidden="true" />
                  Out {formatDateLabel(checkout.checkedOutAt)}
                  {checkout.expectedReturnAt &&
                    ` · due ${formatDateLabel(checkout.expectedReturnAt, { month: "short", day: "numeric" })}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onReturn(checkout.id)}
                className={`${outline} h-8 shrink-0 py-0 text-xs wt-focus-ring`}
              >
                <Undo2 className="size-3.5" aria-hidden="true" />
                Return
              </button>
            </div>
          ))}
        </div>
      )}
    </Panel>
  );
}
