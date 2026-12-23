import { compactField } from "@/components/ui/WorkspaceTable";
import type { CatalogField } from "../financial-catalogs";
import { SettingsField } from "./SettingsFields";

export function CatalogFields<T>({
  fields,
  row,
}: {
  fields: readonly CatalogField<T>[];
  row?: T;
}) {
  return (
    <>
      {fields
        .filter((field) => row || !field.editOnly)
        .map((field) => {
          const value = row ? field.value(row) : (field.defaultValue ?? "");
          if (field.type === "checkbox")
            return (
              <label
                key={field.key}
                className="flex min-h-9 items-center gap-2 text-sm"
              >
                <input
                  name={field.key}
                  type="checkbox"
                  defaultChecked={value === true}
                  className="accent-primary"
                />
                {field.label}
              </label>
            );
          return (
            <SettingsField key={field.key} label={field.label}>
              <input
                name={field.key}
                type={field.type ?? "text"}
                defaultValue={typeof value === "boolean" ? "" : value}
                placeholder={field.placeholder}
                required={field.required}
                min={field.min}
                max={field.max}
                step={field.step}
                maxLength={
                  field.type === "number"
                    ? undefined
                    : field.key === "description"
                      ? 500
                      : 120
                }
                className={compactField + " block w-full min-w-0"}
                style={{ width: "100%", minWidth: 0 }}
              />
            </SettingsField>
          );
        })}
    </>
  );
}
