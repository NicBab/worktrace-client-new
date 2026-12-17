import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
export type Location = {
  id: string;
  name: string;
  code: string;
  isDefault: boolean;
  timezone: string;
  status: "ACTIVE" | "ARCHIVED";
};
export type Access = {
  mode: "ALL" | "ASSIGNED";
  locationIds: string[];
  primaryLocationId?: string | null;
};
export type Assignment = Access & {
  availableLocations: Location[];
  canGrantAll: boolean;
};
export type LocationContext = {
  locations: Location[];
  preferredLocationId: string | null;
  mode: Access["mode"];
};
export const locationsApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    locationContext: b.query<LocationContext, string>({
      query: (id) => `/location-context/${id}`,
      transformResponse: (r: ApiSuccess<LocationContext>) => r.data,
      providesTags: ["Location"],
    }),
    locations: b.query<Location[], string>({
      query: (id) => `/organization-locations/${id}`,
      transformResponse: (r: ApiSuccess<Location[]>) => r.data,
      providesTags: ["Location"],
    }),
    changeLocation: b.mutation<
      unknown,
      { path: string; method: "POST" | "PATCH"; body: object }
    >({
      query: ({ path, method, body }) => ({ url: path, method, body }),
      invalidatesTags: ["Location"],
    }),
    locationAssignment: b.query<Assignment, string>({
      query: (path) => path,
      transformResponse: (r: ApiSuccess<Assignment>) => r.data,
      providesTags: ["Location"],
    }),
    saveLocationAssignment: b.mutation<
      Assignment,
      { path: string; body: Access }
    >({
      query: ({ path, body }) => ({ url: path, method: "PUT", body }),
      transformResponse: (r: ApiSuccess<Assignment>) => r.data,
      invalidatesTags: ["Location"],
    }),
  }),
});
export const {
  useLocationContextQuery,
  useLocationsQuery,
  useChangeLocationMutation,
  useLocationAssignmentQuery,
  useSaveLocationAssignmentMutation,
} = locationsApi;
