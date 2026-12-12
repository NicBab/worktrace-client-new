import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
import type {
  InvitationList,
  InvitationRecord,
  ManageableRole,
} from "@/features/employees/employee.types";
export const employeeInvitationsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getEmployeeInvitations: build.query<
      InvitationList,
      { organizationId: string; page: number }
    >({
      query: ({ organizationId, page }) => ({
        url: `/employee-invitations/${organizationId}`,
        params: { page },
      }),
      transformResponse: (response: ApiSuccess<InvitationList>) =>
        response.data,
      providesTags: (_result, _error, { organizationId }) => [
        { type: "MembershipInvitation", id: organizationId },
      ],
    }),
    createEmployeeInvitation: build.mutation<
      InvitationRecord,
      { organizationId: string; email: string; role: ManageableRole }
    >({
      query: ({ organizationId, ...body }) => ({
        url: `/employee-invitations/${organizationId}`,
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiSuccess<InvitationRecord>) =>
        response.data,
      invalidatesTags: (_result, _error, { organizationId }) => [
        { type: "MembershipInvitation", id: organizationId },
      ],
    }),
    manageEmployeeInvitation: build.mutation<
      InvitationRecord,
      { organizationId: string; id: string; action: "resend" | "revoke" }
    >({
      query: ({ organizationId, id, action }) => ({
        url: `/employee-invitations/${organizationId}/${id}/${action}`,
        method: "POST",
      }),
      transformResponse: (response: ApiSuccess<InvitationRecord>) =>
        response.data,
      invalidatesTags: (_result, _error, { organizationId }) => [
        { type: "MembershipInvitation", id: organizationId },
      ],
    }),
  }),
});
export const {
  useGetEmployeeInvitationsQuery,
  useCreateEmployeeInvitationMutation,
  useManageEmployeeInvitationMutation,
} = employeeInvitationsApi;
