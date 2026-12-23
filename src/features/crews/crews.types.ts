export type CrewRole = "supervisor" | "foreman" | "technician" | "apprentice";

export interface CrewOption {
  id: string;
  name: string;
}

export interface CrewMember {
  membershipId: string;
  crewRole: CrewRole;
}

export interface CrewDraft {
  name: string;
  code: string;
  description: string;
  homeBaseSiteId: string;
  defaultWorkingHours: string;
  fieldSupervisorMembershipId: string;
  foremanMembershipId: string;
  colorToken: string;
  isActive: boolean;
  roster: readonly CrewMember[];
}

export interface CrewRecord extends CrewDraft {
  id: string;
  scheduledToday: number;
}

export interface CrewWorkspaceData {
  crews: readonly CrewRecord[];
  teamMembers: readonly CrewOption[];
  sites: readonly CrewOption[];
  openWorkOrders: number;
}
