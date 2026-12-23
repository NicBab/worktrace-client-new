import { useId, useState, type InputHTMLAttributes } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { Switch } from "@/components/ui/Switch";
import { compactField } from "@/components/ui/WorkspaceTable";
import type {
  CrewDraft,
  CrewMember,
  CrewOption,
  CrewRecord,
} from "../crews.types";
import { validateCrewDraft } from "../crews.utils";
import { CrewRosterEditor } from "./CrewRosterEditor";

function CrewInput({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="block text-sm font-medium">{label}</span>
      <input
        {...props}
        className={`${compactField} w-full min-w-0 placeholder:text-muted-foreground`}
      />
    </label>
  );
}

export function CrewFormDialog({
  crew,
  members,
  sites,
  onClose,
  onSubmit,
}: {
  crew?: CrewRecord;
  members: readonly CrewOption[];
  sites: readonly CrewOption[];
  onClose: () => void;
  onSubmit: (draft: CrewDraft) => void;
}) {
  const id = useId();
  const [isActive, setIsActive] = useState(crew?.isActive ?? true);
  const [roster, setRoster] = useState<readonly CrewMember[]>(
    crew?.roster ?? [],
  );
  const [error, setError] = useState<string>();

  return (
    <FormDialog
      title={crew ? "Edit crew" : "New crew"}
      description="Reusable field team with a supervisor, foreman, and roster."
      className="max-w-2xl"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setError(undefined)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const field = (name: string) => String(form.get(name) ?? "").trim();
          const draft: CrewDraft = {
            name: field("name"),
            code: field("code"),
            description: field("description"),
            homeBaseSiteId: field("homeBaseSiteId"),
            defaultWorkingHours: field("defaultWorkingHours"),
            fieldSupervisorMembershipId: field("fieldSupervisorMembershipId"),
            foremanMembershipId: field("foremanMembershipId"),
            colorToken: field("colorToken"),
            isActive,
            roster,
          };
          const message = validateCrewDraft(draft, members, sites);
          if (message) {
            setError(message);
            return;
          }
          onSubmit(draft);
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <CrewInput
            label="Name *"
            name="name"
            required
            placeholder="Crew A"
            defaultValue={crew?.name ?? ""}
          />
          <CrewInput
            label="Code"
            name="code"
            placeholder="CRW-A"
            defaultValue={crew?.code ?? ""}
          />
        </div>
        <label className="block space-y-1.5">
          <span className="block text-sm font-medium">Description</span>
          <textarea
            name="description"
            rows={3}
            defaultValue={crew?.description ?? ""}
            placeholder="What this crew handles"
            className="block w-full min-w-0 rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground wt-focus-ring"
          />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="min-w-0 space-y-1.5">
            <label htmlFor={`${id}-site`} className="block text-sm font-medium">
              Home base site
            </label>
            <SelectField
              id={`${id}-site`}
              name="homeBaseSiteId"
              defaultValue={crew?.homeBaseSiteId ?? ""}
            >
              <option value="">Not set</option>
              {sites.map((site) => (
                <option key={site.id} value={site.id}>
                  {site.name}
                </option>
              ))}
            </SelectField>
          </div>
          <CrewInput
            label="Default working hours"
            name="defaultWorkingHours"
            placeholder="7:00 AM – 3:30 PM"
            defaultValue={crew?.defaultWorkingHours ?? ""}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              name: "fieldSupervisorMembershipId",
              label: "Field supervisor",
              value: crew?.fieldSupervisorMembershipId,
            },
            {
              name: "foremanMembershipId",
              label: "Foreman",
              value: crew?.foremanMembershipId,
            },
          ].map(({ name, label, value }) => (
            <div key={name} className="min-w-0 space-y-1.5">
              <label
                htmlFor={`${id}-${name}`}
                className="block text-sm font-medium"
              >
                {label}
              </label>
              <SelectField
                id={`${id}-${name}`}
                name={name}
                defaultValue={value ?? ""}
              >
                <option value="">Unassigned</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </SelectField>
            </div>
          ))}
        </div>
        <div className="grid items-end gap-3 sm:grid-cols-2">
          <label className="block min-w-0 space-y-1.5">
            <span className="block text-sm font-medium">Color</span>
            <input
              type="color"
              name="colorToken"
              defaultValue={crew?.colorToken ?? "#3b82f6"}
              className="block h-9 w-full cursor-pointer rounded-md border border-input bg-background p-1 wt-focus-ring"
            />
          </label>
          <div className="flex h-9 items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-xs">
            <span id={`${id}-active`}>Active</span>
            <Switch
              aria-labelledby={`${id}-active`}
              checked={isActive}
              onCheckedChange={setIsActive}
            />
          </div>
        </div>
        <CrewRosterEditor
          members={members}
          roster={roster}
          onChange={(next) => {
            setRoster(next);
            setError(undefined);
          }}
        />
        {error && (
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            className={`${recordOutline} h-8 px-3 text-xs`}
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" className="h-8 px-3 text-xs">
            {crew ? "Save changes" : "Create crew"}
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
