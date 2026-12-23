import { useId } from "react";
import { Switch } from "@/components/ui/Switch";
import type { ServiceEmployeeOption } from "../service-locations.types";

export function LocationEmployeeAccess({
  employees,
  selected,
  onChange,
  active,
  onActiveChange,
  portalAccess,
  onPortalChange,
}: {
  employees: readonly ServiceEmployeeOption[];
  selected: readonly string[];
  onChange: (ids: readonly string[]) => void;
  active: boolean;
  onActiveChange: (enabled: boolean) => void;
  portalAccess: boolean;
  onPortalChange: (enabled: boolean) => void;
}) {
  const id = useId();
  return (
    <>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">Employee access</legend>
        <p className="text-xs text-muted-foreground" id={`${id}-access`}>
          Assigned employees see this location in the employee portal. Leave all
          unselected to allow every employee.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {employees.map((employee) => {
            const checked = selected.includes(employee.id);
            return (
              <label
                key={employee.id}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 ${checked ? "border-primary/60 bg-primary/5" : "border-border"}`}
              >
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-primary wt-focus-ring"
                  checked={checked}
                  aria-describedby={`${id}-access`}
                  onChange={(event) =>
                    onChange(
                      event.target.checked
                        ? [...selected, employee.id]
                        : selected.filter(
                            (memberId) => memberId !== employee.id,
                          ),
                    )
                  }
                />
                <span className="min-w-0">
                  <span className="block text-sm">{employee.name}</span>
                  <span className="block text-xs text-muted-foreground">
                    {employee.role}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border p-3">
          <div>
            <p id={`${id}-active`} className="text-sm">
              Active
            </p>
            <p className="text-xs text-muted-foreground">
              Available for scheduling
            </p>
          </div>
          <Switch
            aria-labelledby={`${id}-active`}
            checked={active}
            onCheckedChange={onActiveChange}
          />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border p-3">
          <div>
            <p id={`${id}-portal`} className="text-sm">
              Portal access
            </p>
            <p className="text-xs text-muted-foreground">
              Visible in the customer portal
            </p>
          </div>
          <Switch
            aria-labelledby={`${id}-portal`}
            checked={portalAccess}
            onCheckedChange={onPortalChange}
          />
        </div>
      </div>
    </>
  );
}
