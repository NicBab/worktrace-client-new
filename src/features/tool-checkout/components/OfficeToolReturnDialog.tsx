import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { ToolCheckoutRecord } from "../tool-checkout.types";
import { toolReturnConditionLabels } from "../tool-checkout.utils";

export function OfficeToolReturnDialog({
  record,
  onClose,
}: {
  record: ToolCheckoutRecord;
  onClose: () => void;
}) {
  const id = useId();
  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  return (
    <FormDialog title="Return Tool" className="max-w-md" onClose={onClose}>
      <form
        className="mt-5 space-y-4"
        onChange={() => setFeedback(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const condition = String(form.get("returnCondition") ?? "");
          if (
            record.status !== "checked_out" ||
            !Object.keys(toolReturnConditionLabels).includes(condition)
          ) {
            setFeedback({
              message:
                "An active checkout and valid return condition are required.",
              error: true,
            });
            return;
          }
          setFeedback({
            message: "Development preview — no tool has been returned.",
            error: false,
          });
        }}
      >
        <div className="space-y-1.5 rounded-lg bg-muted/40 p-3 text-sm">
          <p className="font-medium">{record.assetName}</p>
          <p className="font-mono text-xs text-muted-foreground">
            {record.assetNumber}
          </p>
          <p className="text-xs text-muted-foreground">
            Checked out by {record.checkedOutByName || "—"}
          </p>
        </div>
        <div className="space-y-2">
          <label
            htmlFor={`${id}-condition`}
            className="block text-sm font-medium"
          >
            Return Condition
          </label>
          <SelectField
            id={`${id}-condition`}
            name="returnCondition"
            defaultValue="good"
            required
          >
            {Object.entries(toolReturnConditionLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SelectField>
        </div>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Notes</span>
          <textarea
            name="notes"
            rows={2}
            className={`${compactField} block h-auto min-h-16 w-full resize-y py-2`}
          />
        </label>
        {feedback && (
          <p
            role={feedback.error ? "alert" : "status"}
            className={`text-xs ${feedback.error ? "text-destructive" : "text-muted-foreground"}`}
          >
            {feedback.message}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            className={`${recordOutline} px-4`}
            onClick={onClose}
          >
            Cancel
          </button>
          <Button
            type="submit"
            disabled={record.status !== "checked_out"}
            className="text-sm"
          >
            Confirm Return
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
