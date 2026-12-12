import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
export type InvitationKind = "employee" | "customer";
export type AcceptanceInput =
  | { mode: "existing"; token: string }
  | {
      mode: "new";
      token: string;
      firstName: string;
      lastName: string;
      password: string;
      confirmPassword: string;
    };
export interface AcceptanceResult {
  membershipId: string;
  role: string;
  organizationId?: string;
  customerId?: string;
}
export const invitationAcceptanceApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    acceptInvitation: build.mutation<
      AcceptanceResult,
      { kind: InvitationKind; input: AcceptanceInput }
    >({
      query: ({ kind, input }) => ({
        url: `/${kind}-invitations/accept`,
        method: "POST",
        body: input,
      }),
      transformResponse: (response: ApiSuccess<AcceptanceResult>) =>
        response.data,
      invalidatesTags: ["Membership", "MembershipInvitation", "Customer"],
    }),
  }),
});
export const { useAcceptInvitationMutation } = invitationAcceptanceApi;
