"use client";

import { useState } from "react";
import { FormDialog } from "@/components/ui/FormDialog";
import type { Asset, AssetAssignmentType } from "../assets.types";
import { assetLabel, getAssetAssignee } from "../assets.utils";
import {
  AssetFormActions,
  AssetInput,
  AssetSelect,
  type AssetFormFeedback,
} from "./AssetFormFields";

const assignmentTypes: readonly AssetAssignmentType[] = [
  "employee",
  "crew",
  "work_order",
  "project",
  "warehouse",
  "vehicle",
];

export function AssetAssignmentDialog({
  asset,
  mode,
  onClose,
}: {
  asset: Asset;
  mode: "assign" | "return";
  onClose: () => void;
}) {
  const [status, setStatus] = useState<AssetFormFeedback | null>(null);
  const returning = mode === "return";
  const assignee = getAssetAssignee(asset);

  return (
    <FormDialog
      title={returning ? "Return / Check In" : "Assign Asset"}
      className="max-w-md"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          if (!returning) {
            const form = new FormData(event.currentTarget);
            if (
              !assignmentTypes.some(
                (value) => value === form.get("assignmentType"),
              ) ||
              !String(form.get("assignedToId") ?? "").trim() ||
              !String(form.get("assignedToName") ?? "").trim()
            ) {
              setStatus({
                message:
                  "Select an assignment type and enter the assignee ID and name.",
                error: true,
              });
              return;
            }
          }

          setStatus({
            message: returning
              ? "Development preview — no asset has been returned and no assignment has been closed."
              : "Development preview — no asset assignment has been recorded.",
            error: false,
          });
        }}
      >
        <div className="space-y-1 rounded-lg bg-card p-3 text-sm">
          <p className="text-muted-foreground">{asset.assetNumber}</p>
          <p className="font-medium">{asset.name}</p>
          {returning && assignee && (
            <p className="text-xs text-muted-foreground">
              Assigned To: {assignee}
            </p>
          )}
        </div>
        {returning ? (
          <p className="text-sm text-muted-foreground">
            Return this asset and end its current assignment?
          </p>
        ) : (
          <>
            <AssetSelect
              label="Assignment Type"
              name="assignmentType"
              defaultValue="employee"
            >
              {assignmentTypes.map((value) => (
                <option key={value} value={value}>
                  {assetLabel(value)}
                </option>
              ))}
            </AssetSelect>
            <AssetInput
              label="Assigned To ID"
              name="assignedToId"
              placeholder="Member/Crew/WO ID"
              required
            />
            <AssetInput
              label="Assigned To Name"
              name="assignedToName"
              placeholder="Name"
              required
            />
          </>
        )}
        <AssetFormActions
          status={status}
          submitLabel={returning ? "Return / Check In" : "Assign"}
          onClose={onClose}
        />
      </form>
    </FormDialog>
  );
}
