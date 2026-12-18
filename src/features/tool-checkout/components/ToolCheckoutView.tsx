"use client";

import { useState } from "react";
import { Hammer } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { AvailableTool, ToolCheckoutRecord } from "../tool-checkout.types";
import { availableCheckoutTools } from "../tool-checkout.utils";
import { CheckOutToolDialog } from "./CheckOutToolDialog";
import { OfficeToolReturnDialog } from "./OfficeToolReturnDialog";
import { ToolCheckoutMetrics } from "./ToolCheckoutMetrics";
import { ToolCheckoutRecordDialog } from "./ToolCheckoutRecordDialog";
import { ToolCheckoutTable } from "./ToolCheckoutTable";

type CheckoutDialog =
  | { mode: "checkout" }
  | { mode: "details" | "return"; record: ToolCheckoutRecord };

export function ToolCheckoutView({
  checkouts,
  tools,
  asOf,
  preview = false,
}: {
  checkouts?: readonly ToolCheckoutRecord[];
  tools?: readonly AvailableTool[];
  asOf?: string;
  preview?: boolean;
}) {
  const [dialog, setDialog] = useState<CheckoutDialog | null>(null);
  const canCheckout = preview && checkouts !== undefined && tools !== undefined;
  const canReturn = preview && checkouts !== undefined;

  return (
    <section className="space-y-6">
      <PageHeader
        title="Tool Checkout"
        description="Track tool checkouts, returns, and condition. Overdue returns are highlighted."
        breadcrumbs={[]}
        icon={<Hammer className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!canCheckout}
            title={
              canCheckout ? undefined : "Tool Checkout API is not connected yet"
            }
            onClick={() => setDialog({ mode: "checkout" })}
          >
            <Hammer className="size-4" />
            Check Out Tool
          </Button>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <ToolCheckoutMetrics checkouts={checkouts} asOf={asOf} />
      <ToolCheckoutTable
        checkouts={checkouts}
        asOf={asOf}
        onOpen={(record) => setDialog({ mode: "details", record })}
        onReturn={
          canReturn
            ? (record) => setDialog({ mode: "return", record })
            : undefined
        }
      />
      {dialog?.mode === "checkout" && canCheckout && (
        <CheckOutToolDialog
          tools={availableCheckoutTools(tools, checkouts)}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog?.mode === "details" && (
        <ToolCheckoutRecordDialog
          record={dialog.record}
          onClose={() => setDialog(null)}
        />
      )}
      {dialog?.mode === "return" && canReturn && (
        <OfficeToolReturnDialog
          record={dialog.record}
          onClose={() => setDialog(null)}
        />
      )}
    </section>
  );
}
