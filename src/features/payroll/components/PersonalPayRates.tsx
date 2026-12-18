"use client";
import { useState } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/ReportEditorUI";
import { compactField } from "@/components/ui/WorkspaceTable";

const payFields = [
  {
    key: "hourly",
    label: "Hourly rate",
    help: "Per hour · Regular hours",
    readOnly: false,
  },
  {
    key: "overtime",
    label: "Overtime rate",
    help: "Per hour · Overtime hours",
    readOnly: false,
  },
  {
    key: "doubleTime",
    label: "Double time rate",
    help: "Per hour · Double time hours",
    readOnly: false,
  },
  {
    key: "commission",
    label: "Commission rate",
    help: "Per hour · Commission hours",
    readOnly: false,
  },
  {
    key: "travel",
    label: "Travel pay rate",
    help: "Operational standard set by the office",
    readOnly: true,
  },
  {
    key: "mileage",
    label: "Per mile rate",
    help: "Operational standard set by the office",
    readOnly: true,
  },
  {
    key: "perDiem",
    label: "Per diem rate",
    help: "Operational standard set by the office",
    readOnly: true,
  },
] as const;
type PayField = (typeof payFields)[number]["key"];
const initialRates: Record<PayField, string> = {
  hourly: "0",
  overtime: "0",
  doubleTime: "0",
  commission: "0",
  travel: "0",
  mileage: "0",
  perDiem: "0",
};
const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function PersonalPayRates({
  timeZoneChanged,
}: {
  timeZoneChanged: boolean;
}) {
  const [jobCode, setJobCode] = useState("");
  const [rates, setRates] = useState(initialRates);
  const [notice, setNotice] = useState(false);
  const dirty =
    timeZoneChanged ||
    jobCode !== "" ||
    payFields.some(({ key }) => rates[key] !== initialRates[key]);
  return (
    <Panel
      title="Personal pay rates"
      subtitle="Your job code and what one hour of each kind of time pays you. Travel, mileage and per diem are operational standards set by the office."
    >
      <form
        className="space-y-5 p-4 pt-5"
        onSubmit={(event) => {
          event.preventDefault();
          setNotice(true);
        }}
      >
        <label className="block max-w-xs space-y-1.5 text-xs">
          <span>Job code</span>
          <input
            className={compactField + " w-full min-w-0"}
            placeholder="e.g. TECH II"
            value={jobCode}
            onChange={(event) => {
              setJobCode(event.target.value);
              setNotice(false);
            }}
          />
          <span className="block text-muted-foreground">
            Shown on your daily labor reports.
          </span>
        </label>
        <div
          className="grid min-w-0 grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2"
          style={{ alignItems: "start" }}
        >
          {payFields.map(({ key, label, help, readOnly }) => (
            <label key={key} className="block min-w-0 space-y-1.5 text-xs">
              <span>{label}</span>
              <span
                className={`relative block ${readOnly ? "opacity-50" : ""}`}
              >
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground">
                  $
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  disabled={readOnly}
                  value={rates[key]}
                  onChange={(event) => {
                    setRates((previous) => ({
                      ...previous,
                      [key]: event.target.value,
                    }));
                    setNotice(false);
                  }}
                  className={compactField + " w-full min-w-0 pl-6"}
                  style={{ width: "100%", minWidth: 0 }}
                />
              </span>
              <span className="block text-muted-foreground">{help}</span>
            </label>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
          <p className="text-xs text-muted-foreground">
            A 40-hour regular week pays{" "}
            <span className="font-medium text-foreground">
              {currency.format(Math.max(0, Number(rates.hourly) || 0) * 40)}
            </span>
          </p>
          <Button type="submit" disabled={!dirty} className="gap-2 text-xs">
            <Save className="size-4" />
            Save settings
          </Button>
        </div>
        {notice && (
          <p role="status" className="text-xs text-muted-foreground">
            Settings are a UI preview only. Saving to your account is not
            connected yet.
          </p>
        )}
      </form>
    </Panel>
  );
}
