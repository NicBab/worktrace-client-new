"use client";

import { authApi } from "@/store/api/authApi";
import { useAppSelector } from "@/store/hooks";
import { OfficeDashboard } from "./OfficeDashboard";

export function Dashboard() {
  const organizationName = useAppSelector(
    (state) => state.workspace.activeOrganizationName,
  );
  const { currentData: session } =
    authApi.endpoints.currentUser.useQuery("office");

  return (
    <OfficeDashboard
      firstName={
        session?.portal === "office" ? session.user.firstName : undefined
      }
      organizationName={organizationName ?? "Your workspace"}
    />
  );
}
