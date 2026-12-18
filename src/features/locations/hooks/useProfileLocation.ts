"use client";
import { useLocationContextQuery } from "@/store/api/locationsApi";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setActiveLocation,
  setActiveOrganization,
} from "@/store/slices/workspaceSlice";
export function useProfileLocation(
  organizationId: string | undefined,
  organizationName?: string,
) {
  const activeId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const selected = useAppSelector((state) => state.workspace.activeLocationId);
  const query = useLocationContextQuery(organizationId ?? "", {
    skip: !organizationId,
    refetchOnMountOrArgChange: true,
    pollingInterval: 30000,
  });
  const dispatch = useAppDispatch();
  const locations = !query.isError ? (query.currentData?.locations ?? []) : [];
  const locationId =
    locations.find(
      (location) => activeId === organizationId && location.id === selected,
    )?.id ??
    locations.find(
      (location) => location.id === query.currentData?.preferredLocationId,
    )?.id ??
    locations[0]?.id ??
    null;
  function select(id: string) {
    if (
      !organizationId ||
      !organizationName ||
      !locations.some((location) => location.id === id)
    )
      return;
    if (activeId !== organizationId)
      dispatch(
        setActiveOrganization({ id: organizationId, name: organizationName }),
      );
    dispatch(setActiveLocation(id));
  }
  return {
    locations,
    locationId,
    select,
    status: query.isError
      ? "Location unavailable"
      : query.isFetching
        ? "Loading…"
        : "No locations",
    timeZone: locations.find((location) => location.id === locationId)
      ?.timezone,
  };
}
