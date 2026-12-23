import type { CrewDraft, CrewOption, CrewRole } from "./crews.types";

export const crewRoleLabels: Record<CrewRole, string> = {
  supervisor: "Supervisor",
  foreman: "Foreman",
  technician: "Technician",
  apprentice: "Apprentice",
};

export const crewRoles: readonly CrewRole[] = [
  "supervisor",
  "foreman",
  "technician",
  "apprentice",
];

export function isCrewRole(value: string): value is CrewRole {
  return crewRoles.some((role) => role === value);
}

export function crewOptionName(options: readonly CrewOption[], id: string) {
  return options.find((option) => option.id === id)?.name ?? "—";
}

export function validateCrewDraft(
  draft: CrewDraft,
  teamMembers: readonly CrewOption[],
  sites: readonly CrewOption[],
): string | undefined {
  if (!draft.name.trim()) return "Enter a crew name.";
  if (!/^#[0-9a-f]{6}$/i.test(draft.colorToken))
    return "Select a valid crew color.";
  if (
    draft.homeBaseSiteId &&
    !sites.some(({ id }) => id === draft.homeBaseSiteId)
  )
    return "Select a valid home base site.";

  const memberExists = (id: string) =>
    teamMembers.some((member) => member.id === id);
  if (
    [draft.fieldSupervisorMembershipId, draft.foremanMembershipId].some(
      (id) => id && !memberExists(id),
    )
  )
    return "Select a valid team member for the supervisor and foreman.";

  const rosterIds = draft.roster.map(({ membershipId }) => membershipId);
  if (new Set(rosterIds).size !== rosterIds.length)
    return "A team member can only be assigned to this crew once.";
  if (
    draft.roster.some(
      ({ membershipId, crewRole }) =>
        !memberExists(membershipId) || !isCrewRole(crewRole),
    )
  )
    return "Select valid roster members and roles.";
}
