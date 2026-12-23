import { Check, Copy, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { recordOutline } from "@/components/ui/RecordPanel";
import {
  permissionActions,
  type PreviewPermissionModule,
  type PreviewRole,
  type PermissionAction,
} from "../roles.types";
import { permissionKey } from "../roles.utils";

export function PermissionMatrix({
  role,
  modules,
  draft,
  dirty,
  onToggle,
  onDuplicate,
  onCancel,
  onSave,
}: {
  role: PreviewRole;
  modules: readonly PreviewPermissionModule[];
  draft: readonly string[];
  dirty: boolean;
  onToggle: (module: PreviewPermissionModule, action: PermissionAction) => void;
  onDuplicate: () => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <section className="wt-surface min-w-0 overflow-hidden">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <h2 className="break-words text-sm font-medium">{role.name}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {role.description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={dirty}
            className={`${recordOutline} h-8 gap-1 px-2.5 text-xs`}
            onClick={onDuplicate}
          >
            <Copy className="size-3.5" aria-hidden="true" /> Duplicate
          </button>
          {role.isSystem && (
            <span className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
              <Lock className="size-3" aria-hidden="true" /> System
            </span>
          )}
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-sm">
          <thead>
            <tr className="border-b border-border">
              <th
                scope="col"
                className="w-[30%] px-4 py-2.5 text-left text-xs font-medium text-muted-foreground"
              >
                Module
              </th>
              {permissionActions.map((action) => (
                <th
                  key={action.key}
                  scope="col"
                  className="px-2 py-2.5 text-center text-xs font-medium text-muted-foreground"
                >
                  {action.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {modules.map((module) => (
              <tr
                key={module.key}
                className="border-b border-border/50 hover:bg-muted/20"
              >
                <th scope="row" className="px-4 py-2.5 text-left font-medium">
                  {module.label}
                </th>
                {permissionActions.map((action) => {
                  const supported = module.actions.includes(action.key);
                  const checked = draft.includes(
                    permissionKey(module, action.key),
                  );
                  return (
                    <td key={action.key} className="px-2 py-2.5 text-center">
                      {supported ? (
                        <button
                          type="button"
                          role="checkbox"
                          aria-label={`${action.label} ${module.label}`}
                          aria-checked={checked}
                          disabled={role.isSystem}
                          onClick={() => onToggle(module, action.key)}
                          className={`inline-grid size-4 place-items-center rounded border align-middle wt-focus-ring disabled:cursor-default ${checked ? "border-primary bg-primary text-primary-foreground" : "border-border enabled:hover:border-primary/50"}`}
                        >
                          {checked && (
                            <Check className="size-3" aria-hidden="true" />
                          )}
                        </button>
                      ) : (
                        <span
                          className="text-muted-foreground/40"
                          aria-label="Not applicable"
                        >
                          —
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="flex flex-wrap items-center justify-end gap-2 px-4 py-3">
        {dirty && (
          <p role="status" className="mr-auto text-xs text-muted-foreground">
            Unsaved preview changes
          </p>
        )}
        <button
          type="button"
          disabled={role.isSystem || !dirty}
          onClick={onCancel}
          className={`${recordOutline} h-8 px-3 text-xs`}
        >
          Cancel
        </button>
        <Button
          disabled={role.isSystem || !dirty}
          onClick={onSave}
          className="h-8 px-3 text-xs"
        >
          Save changes
        </Button>
      </footer>
    </section>
  );
}
