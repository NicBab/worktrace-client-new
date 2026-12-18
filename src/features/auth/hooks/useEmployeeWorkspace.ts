"use client";
import type { AuthenticationResult } from "@/features/auth/auth.types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setActiveOrganization } from "@/store/slices/workspaceSlice";

export function useEmployeeWorkspace(
  session: AuthenticationResult | undefined,
) {
  const activeId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const dispatch = useAppDispatch();

  // Preserve the existing management-only employee portal boundary.
  const initial = session?.memberships.find((membership) =>
    ["OWNER", "ADMIN", "MANAGER", "ACCOUNTING"].includes(membership.role),
  );
  const memberships =
    initial && ["OWNER", "ADMIN", "MANAGER"].includes(initial.role)
      ? (session?.memberships ?? []).filter((membership) =>
          ["OWNER", "ADMIN", "MANAGER"].includes(membership.role),
        )
      : [];

  const member =
    memberships.find((membership) => membership.organizationId === activeId) ??
    memberships[0];
  function selectOrganization(id: string) {
    const next = memberships.find(
      (membership) => membership.organizationId === id,
    );
    if (next)
      dispatch(
        setActiveOrganization({
          id: next.organizationId,
          name: next.organization.name,
        }),
      );
  }
  return { member, memberships, selectOrganization };
}
