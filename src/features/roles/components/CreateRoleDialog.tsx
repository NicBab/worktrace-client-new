import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { PreviewRole, RoleDraft } from "../roles.types";
import { validateRoleDraft } from "../roles.utils";

export function CreateRoleDialog({
  roles,
  initialDraft,
  onClose,
  onCreate,
}: {
  roles: readonly PreviewRole[];
  initialDraft?: RoleDraft;
  onClose: () => void;
  onCreate: (draft: RoleDraft) => void;
}) {
  const [error, setError] = useState<string>();
  return (
    <FormDialog
      title="Create custom role"
      description="Define a role tailored to your organization's workflow."
      className="max-w-md"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setError(undefined)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const draft = {
            name: String(form.get("name") ?? "").trim(),
            description: String(form.get("description") ?? "").trim(),
          };
          const message = validateRoleDraft(draft, roles);
          if (message) {
            setError(message);
            return;
          }
          onCreate(draft);
        }}
      >
        <label className="block space-y-1.5">
          <span className="block text-sm font-medium">Role name</span>
          <input
            name="name"
            required
            defaultValue={initialDraft?.name ?? ""}
            placeholder="e.g. Safety Officer"
            className={`${compactField} block w-full placeholder:text-muted-foreground`}
          />
        </label>
        <label className="block space-y-1.5">
          <span className="block text-sm font-medium">Description</span>
          <textarea
            name="description"
            defaultValue={initialDraft?.description ?? ""}
            rows={3}
            placeholder="What can this role do?"
            className="block w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground wt-focus-ring"
          />
        </label>
        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
        <footer className="flex justify-end gap-2">
          <button
            type="button"
            className={`${recordOutline} h-9 px-3`}
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" className="h-9 px-3 text-sm">
            Create role
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
