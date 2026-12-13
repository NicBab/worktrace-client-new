import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
import type { PortalProfile } from "@/features/customer-portal/portal.types";
export const customerPortalApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    portalProfile: b.query<
      PortalProfile,
      {
        organizationId: string;
        customerId: string;
        mode: "office" | "customer";
      }
    >({
      query: ({ organizationId, customerId, mode }) =>
        `/customer-portal/${mode}/${organizationId}/${customerId}/profile`,
      transformResponse: (r: ApiSuccess<PortalProfile>) => r.data,
      providesTags: (_r, _e, a) => [{ type: "Customer", id: a.organizationId }],
    }),
  }),
});
export const { usePortalProfileQuery } = customerPortalApi;
