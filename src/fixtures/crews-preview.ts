import type {
  CrewRecord,
  CrewWorkspaceData,
} from "@/features/crews/crews.types";

// Reference snapshot, not live organization membership or scheduling data.
const crews: readonly CrewRecord[] = [
  {
    id: "preview-crew-tmc",
    name: "Trinity Mechanical Crew",
    code: "TMC",
    description: "Mechanical, HVAC, and welding",
    colorToken: "#10b981",
    homeBaseSiteId: "",
    defaultWorkingHours: "07:00-17:00",
    fieldSupervisorMembershipId: "preview-member-tomas",
    foremanMembershipId: "preview-member-lena",
    isActive: true,
    roster: [],
    scheduledToday: 0,
  },
  {
    id: "preview-crew-nec",
    name: "Northgate Electrical Crew",
    code: "NEC",
    description: "Electrical and power distribution",
    colorToken: "#f59e0b",
    homeBaseSiteId: "",
    defaultWorkingHours: "",
    fieldSupervisorMembershipId: "preview-member-tomas",
    foremanMembershipId: "",
    isActive: true,
    roster: [],
    scheduledToday: 0,
  },
  {
    id: "preview-crew-bcc",
    name: "Bayou Controls Crew",
    code: "BCC",
    description: "Controls, instrumentation, and PLC specialists",
    colorToken: "#3b82f6",
    homeBaseSiteId: "",
    defaultWorkingHours: "",
    fieldSupervisorMembershipId: "preview-member-tomas",
    foremanMembershipId: "preview-member-lena",
    isActive: true,
    roster: [],
    scheduledToday: 0,
  },
];

export const crewPreviewData: CrewWorkspaceData = {
  crews,
  teamMembers: [
    { id: "preview-member-tomas", name: "Tomás García" },
    { id: "preview-member-lena", name: "Lena Ortiz" },
    { id: "preview-member-jake", name: "Jake Sullivan" },
    { id: "preview-member-amara", name: "Amara Okafor" },
    { id: "preview-member-eli", name: "Eli Carter" },
    { id: "preview-member-ravi", name: "Ravi Desai" },
  ],
  sites: [
    { id: "preview-site-warehouse", name: "Main Warehouse" },
    { id: "preview-site-yard", name: "Main Yard" },
  ],
  openWorkOrders: 19,
};
