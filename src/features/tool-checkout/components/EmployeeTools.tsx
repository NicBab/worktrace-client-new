"use client";

import { useState } from "react";
import type {
  AvailableTool,
  OpenToolCheckout,
  ToolReturnRecord,
} from "@/features/tool-checkout/tool-checkout.types";
import { AvailableTools } from "./AvailableTools";
import { CheckedOutTools } from "./CheckedOutTools";
import { ToolReturnDialog } from "./ToolReturnDialog";
import { ToolReturnHistory } from "./ToolReturnHistory";

export function EmployeeTools({
  availableTools = [],
  checkouts = [],
  returnHistory = [],
}: {
  availableTools?: readonly AvailableTool[];
  checkouts?: readonly OpenToolCheckout[];
  returnHistory?: readonly ToolReturnRecord[];
}) {
  const [returningId, setReturningId] = useState<string | null>(null);
  const returning = checkouts.find((checkout) => checkout.id === returningId);

  return (
    <div className="min-w-0 space-y-4">
      <header>
        <h1 className="text-xl font-semibold">Tools &amp; Equipment</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Check out company tools and return them when the job is done.
        </p>
      </header>
      <CheckedOutTools checkouts={checkouts} onReturn={setReturningId} />
      <AvailableTools tools={availableTools} />
      <ToolReturnHistory records={returnHistory} />
      {returning && (
        <ToolReturnDialog
          key={returning.id}
          checkout={returning}
          onClose={() => setReturningId(null)}
        />
      )}
    </div>
  );
}
