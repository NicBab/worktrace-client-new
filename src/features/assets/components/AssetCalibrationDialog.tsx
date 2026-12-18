"use client";

import { useState } from "react";
import { FormDialog } from "@/components/ui/FormDialog";
import type { AssetCalibrationRecord } from "../assets.types";
import { assetLabel, isAssetCalendarDate } from "../assets.utils";
import {
  AssetFormActions,
  AssetInput,
  AssetSelect,
  AssetTextarea,
  type AssetFormFeedback,
} from "./AssetFormFields";

const calibrationResults: readonly AssetCalibrationRecord["result"][] = [
  "pass",
  "fail",
  "conditional",
];

export function AssetCalibrationDialog({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState<AssetFormFeedback | null>(null);

  return (
    <FormDialog
      title="Record Calibration"
      className="max-w-md"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const field = (name: string) => String(form.get(name) ?? "").trim();
          const performedDate = field("performedDate");
          const expirationDate = field("expirationDate");

          if (!field("certificateNumber") || !field("performedBy")) {
            setStatus({
              message:
                "Enter a certificate number and the person who performed the calibration.",
              error: true,
            });
            return;
          }

          if (
            !isAssetCalendarDate(performedDate) ||
            !isAssetCalendarDate(expirationDate) ||
            expirationDate < performedDate
          ) {
            setStatus({
              message:
                "Enter valid dates with expiration on or after the performed date.",
              error: true,
            });
            return;
          }

          if (!calibrationResults.some((value) => value === field("result"))) {
            setStatus({
              message: "Select a valid calibration result.",
              error: true,
            });
            return;
          }

          setStatus({
            message: "Development preview — no calibration record has been saved.",
            error: false,
          });
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AssetInput label="Certificate #" name="certificateNumber" required />
          <AssetInput label="Performed By" name="performedBy" required />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AssetInput
            label="Performed Date"
            name="performedDate"
            type="date"
            required
          />
          <AssetInput
            label="Expiration Date"
            name="expirationDate"
            type="date"
            required
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AssetInput label="Tolerance" name="tolerance" placeholder="±0.5%" />
          <AssetSelect label="Result" name="result" defaultValue="pass">
            {calibrationResults.map((value) => (
              <option key={value} value={value}>
                {assetLabel(value)}
              </option>
            ))}
          </AssetSelect>
        </div>
        <AssetTextarea label="Notes" name="notes" />
        <AssetFormActions
          status={status}
          submitLabel="Record"
          onClose={onClose}
        />
      </form>
    </FormDialog>
  );
}
