"use client";
import { Plus, X } from "lucide-react";
import { DlrSection } from "./DlrSection";
import { field, outline, nonnegative, type DlrLineItem } from "../dlr.types";

export function DlrLineItems({
  title,
  subtitle,
  empty,
  action,
  items,
  onChange,
  editable,
  valueLabel,
  total,
}: {
  title: string;
  subtitle: string;
  empty: string;
  action: string;
  items: DlrLineItem[];
  onChange: (items: DlrLineItem[]) => void;
  editable: boolean;
  valueLabel: string;
  total?: string;
}) {
  const add = (
    <button
      type="button"
      className={outline}
      onClick={() =>
        onChange([
          ...items,
          { id: crypto.randomUUID(), description: "", value: 0 },
        ])
      }
    >
      <Plus className="size-4" /> {action}
    </button>
  );
  return (
    <DlrSection
      title={title}
      subtitle={subtitle}
      action={
        total !== undefined ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">{total}</span>
            {editable && add}
          </div>
        ) : undefined
      }
    >
      {!items.length && (
        <p className="text-xs text-muted-foreground">{empty}</p>
      )}
      {items.map((item) => (
        <div key={item.id} className="flex flex-wrap items-center gap-2">
          {editable ? (
            <>
              <input
                aria-label={title + " description"}
                placeholder="Description"
                className={field + " flex-1 min-w-40"}
                value={item.description}
                onChange={(e) =>
                  onChange(
                    items.map((row) =>
                      row.id === item.id
                        ? { ...row, description: e.target.value }
                        : row,
                    ),
                  )
                }
              />
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                {valueLabel}
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={item.value}
                  className={field + " max-w-28"}
                  onChange={(e) =>
                    onChange(
                      items.map((row) =>
                        row.id === item.id
                          ? {
                              ...row,
                              value: nonnegative(e.target.valueAsNumber),
                            }
                          : row,
                      ),
                    )
                  }
                />
              </label>
              <button
                type="button"
                className={outline}
                aria-label={"Remove " + title + " item"}
                onClick={() =>
                  onChange(items.filter((row) => row.id !== item.id))
                }
              >
                <X className="size-4" />
              </button>
            </>
          ) : (
            <>
              <span className="flex-1 text-sm">{item.description || "—"}</span>
              <span className="text-sm">
                {valueLabel}: {item.value}
              </span>
            </>
          )}
        </div>
      ))}
      {editable && total === undefined && add}
    </DlrSection>
  );
}
