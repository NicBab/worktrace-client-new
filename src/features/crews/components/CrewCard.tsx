import { Calendar, HardHat, Pencil } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { CrewOption, CrewRecord } from "../crews.types";
import { crewOptionName } from "../crews.utils";

export function CrewCard({
  crew,
  teamMembers,
  onEdit,
}: {
  crew: CrewRecord;
  teamMembers: readonly CrewOption[];
  onEdit: () => void;
}) {
  const fields = [
    {
      label: "Supervisor",
      value: crewOptionName(teamMembers, crew.fieldSupervisorMembershipId),
    },
    {
      label: "Foreman",
      value: crewOptionName(teamMembers, crew.foremanMembershipId),
    },
    { label: "Members", value: crew.roster.length },
  ];

  return (
    <SectionCard>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-4 flex items-start gap-3">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-xl ring-1 ring-border"
            style={{
              color: crew.colorToken,
              backgroundColor: `${crew.colorToken}20`,
            }}
          >
            <HardHat className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <h2 className="truncate text-sm font-medium" title={crew.name}>
              {crew.name}
            </h2>
            {crew.code && (
              <p className="truncate font-mono text-xs text-muted-foreground">
                {crew.code}
              </p>
            )}
          </div>
          {!crew.isActive && (
            <span className="rounded border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground">
              Inactive
            </span>
          )}
          <button
            type="button"
            aria-label={`Edit ${crew.name}`}
            title="Edit crew"
            className="grid size-8 shrink-0 place-items-center rounded-md hover:bg-accent wt-focus-ring"
            onClick={onEdit}
          >
            <Pencil className="size-4" aria-hidden="true" />
          </button>
        </div>
        {crew.description && (
          <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
            {crew.description}
          </p>
        )}
        <dl className="mb-3 space-y-1.5 text-sm">
          {fields.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-3"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="min-w-0 break-words text-right text-xs">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-auto flex items-center gap-2 border-t border-border pt-3">
          <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="size-3" aria-hidden="true" />{" "}
            {crew.scheduledToday} today
          </span>
          <div className="ml-auto flex -space-x-1.5">
            {crew.roster.slice(0, 5).map(({ membershipId }) => {
              const name = crewOptionName(teamMembers, membershipId);
              return (
                <span
                  key={membershipId}
                  title={name}
                  className="grid size-6 place-items-center rounded-full border border-border bg-muted text-[10px] font-medium ring-2 ring-background"
                >
                  {name
                    .split(/\s+/)
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
