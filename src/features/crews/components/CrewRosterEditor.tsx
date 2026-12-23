import { useId, useState } from "react";
import { Plus, X } from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { CrewMember, CrewOption, CrewRole } from "../crews.types";
import {
  crewOptionName,
  crewRoleLabels,
  crewRoles,
  isCrewRole,
} from "../crews.utils";

export function CrewRosterEditor({
  members,
  roster,
  onChange,
}: {
  members: readonly CrewOption[];
  roster: readonly CrewMember[];
  onChange: (roster: readonly CrewMember[]) => void;
}) {
  const id = useId();
  const [memberId, setMemberId] = useState("");
  const [role, setRole] = useState<CrewRole>("technician");
  const available = members.filter(
    (member) => !roster.some(({ membershipId }) => membershipId === member.id),
  );
  const canAdd = available.some(({ id }) => id === memberId);

  function addMember() {
    if (!canAdd) return;
    onChange([...roster, { membershipId: memberId, crewRole: role }]);
    setMemberId("");
    setRole("technician");
  }

  return (
    <section
      aria-labelledby={id}
      className="space-y-2.5 rounded-lg border border-border p-3"
    >
      <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <h3 id={id} className="font-medium tracking-wide uppercase">
          Crew roster
        </h3>
        <span>{roster.length} assigned</span>
      </div>
      {roster.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          No members assigned yet.
        </p>
      ) : (
        <div className="divide-y divide-border">
          {roster.map(({ membershipId, crewRole }) => {
            const name = crewOptionName(members, membershipId);
            return (
              <div
                key={membershipId}
                className="flex min-w-0 items-center gap-2 py-2"
              >
                <span className="min-w-0 flex-1 break-words text-sm">
                  {name}
                </span>
                <SelectField
                  aria-label={`Role for ${name}`}
                  className="sm:w-32"
                  value={crewRole}
                  onChange={(event) => {
                    const value = event.target.value;
                    if (isCrewRole(value))
                      onChange(
                        roster.map((member) =>
                          member.membershipId === membershipId
                            ? { ...member, crewRole: value }
                            : member,
                        ),
                      );
                  }}
                >
                  {crewRoles.map((value) => (
                    <option key={value} value={value}>
                      {crewRoleLabels[value]}
                    </option>
                  ))}
                </SelectField>
                <button
                  type="button"
                  aria-label={`Remove ${name}`}
                  className="grid size-8 shrink-0 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground wt-focus-ring"
                  onClick={() =>
                    onChange(
                      roster.filter(
                        (member) => member.membershipId !== membershipId,
                      ),
                    )
                  }
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      )}
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:grid-cols-[minmax(0,1fr)_7.5rem_auto]">
        <div className="col-span-2 min-w-0 sm:col-span-1">
          <SelectField
            aria-label="Add a team member"
            value={memberId}
            onChange={(event) => setMemberId(event.target.value)}
          >
            <option value="">Add a team member...</option>
            {available.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </SelectField>
        </div>
        <SelectField
          aria-label="Crew role"
          value={role}
          onChange={(event) => {
            const value = event.target.value;
            if (isCrewRole(value)) setRole(value);
          }}
        >
          {crewRoles.map((value) => (
            <option key={value} value={value}>
              {crewRoleLabels[value]}
            </option>
          ))}
        </SelectField>
        <button
          type="button"
          className={`${recordOutline} h-9 whitespace-nowrap`}
          disabled={!canAdd}
          onClick={addMember}
        >
          <Plus className="size-4" aria-hidden="true" /> Add
        </button>
      </div>
    </section>
  );
}
