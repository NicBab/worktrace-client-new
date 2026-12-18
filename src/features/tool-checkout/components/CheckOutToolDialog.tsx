import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { AvailableTool } from "../tool-checkout.types";

export function CheckOutToolDialog({
  tools,
  onClose,
}: {
  tools: readonly AvailableTool[];
  onClose: () => void;
}) {
  const id = useId();
  const [toolId, setToolId] = useState("");
  const [borrower, setBorrower] = useState("");
  const [feedback, setFeedback] = useState<{
    message: string;
    error: boolean;
  } | null>(null);
  const canSubmit =
    tools.some((tool) => tool.id === toolId) && borrower.trim().length > 0;

  return (
    <FormDialog title="Check Out Tool" className="max-w-md" onClose={onClose}>
      <form
        className="mt-5 space-y-4"
        onChange={() => setFeedback(null)}
        onSubmit={(event) => {
          event.preventDefault();
          if (!canSubmit) {
            setFeedback({
              message: "Select an available tool and enter the borrower name.",
              error: true,
            });
            return;
          }
          const form = new FormData(event.currentTarget);
          const expectedReturn = String(form.get("expectedReturnAt") ?? "");
          if (
            expectedReturn &&
            !Number.isFinite(new Date(expectedReturn).getTime())
          ) {
            setFeedback({
              message: "Enter a valid expected return.",
              error: true,
            });
            return;
          }
          setFeedback({
            message: "Development preview — no tool has been checked out.",
            error: false,
          });
        }}
      >
        <div className="space-y-2">
          <label htmlFor={`${id}-tool`} className="block text-sm font-medium">
            Tool *
          </label>
          <SelectField
            id={`${id}-tool`}
            name="toolId"
            value={toolId}
            onChange={(event) => setToolId(event.target.value)}
            required
          >
            <option value="">Select a tool...</option>
            {tools.map((tool) => (
              <option key={tool.id} value={tool.id}>
                {tool.assetNumber} — {tool.name}
              </option>
            ))}
          </SelectField>
          {!tools.length && (
            <p className="text-xs text-muted-foreground">
              No tools are currently available for checkout.
            </p>
          )}
        </div>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Checked Out By *</span>
          <input
            name="checkedOutByName"
            placeholder="Name"
            value={borrower}
            onChange={(event) => setBorrower(event.target.value)}
            required
            className={`${compactField} w-full placeholder:text-muted-foreground`}
          />
        </label>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Expected Return</span>
          <input
            name="expectedReturnAt"
            type="datetime-local"
            className={`${compactField} w-full min-w-0`}
          />
        </label>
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
          <Button type="submit" disabled={!canSubmit} className="text-sm">
            Check Out
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
