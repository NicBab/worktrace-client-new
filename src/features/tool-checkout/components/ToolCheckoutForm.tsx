"use client";

import { useId, useState } from "react";
import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { outline } from "@/components/ui/ReportEditorUI";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { AvailableTool } from "@/features/tool-checkout/tool-checkout.types";

export function ToolCheckoutForm({
  tool,
  onCancel,
}: {
  tool: AvailableTool;
  onCancel: () => void;
}) {
  const id = useId();
  const [status, setStatus] = useState("");

  return (
    <form
      aria-label="Tool checkout"
      className="space-y-3 rounded-lg border border-border bg-muted/20 p-3"
      onSubmit={(event) => {
        event.preventDefault();
        setStatus(
          "Tool checkout is not connected yet. No tool was checked out.",
        );
      }}
    >
      <p className="text-sm">
        <span className="font-mono text-xs text-primary">
          {tool.assetNumber}
        </span>{" "}
        · {tool.name}
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <label
            htmlFor={`${id}-expected-return`}
            className="block text-xs font-medium"
          >
            Expected return
          </label>
          <input
            id={`${id}-expected-return`}
            type="date"
            className={`${compactField} h-8! w-full min-w-0 bg-transparent px-3 text-xs!`}
            style={{ width: "100%", minWidth: 0, display: "block" }}
          />
        </div>
        <div className="min-w-0 space-y-1">
          <label htmlFor={`${id}-notes`} className="block text-xs font-medium">
            Notes
          </label>
          <input
            id={`${id}-notes`}
            type="text"
            placeholder="Optional"
            className={`${compactField} h-8! w-full min-w-0 bg-transparent text-xs! placeholder:text-muted-foreground`}
          />
        </div>
      </div>
      {status && (
        <p role="status" className="text-xs text-muted-foreground">
          {status}
        </p>
      )}
      <div
        className="grid grid-cols-2 gap-2"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,minmax(0,1fr))",
          gap: 8,
        }}
      >
        <button
          type="button"
          onClick={onCancel}
          className={`${outline} h-8 min-w-0 py-0 text-xs wt-focus-ring`}
        >
          Cancel
        </button>
        <Button type="submit" className="h-8 min-w-0 gap-2 px-3! py-0! text-xs">
          <Wrench className="size-3.5 shrink-0" aria-hidden="true" />
          Check out
        </Button>
      </div>
    </form>
  );
}
