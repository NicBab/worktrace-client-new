import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
import type {
  Customer,
  CustomerInput,
  CustomerList,
  CustomerInvite,
  CustomerRole,
  CustomerMembers,
  CustomerMember,
} from "@/features/customers/customer.types";
export const customersApi = baseApi.injectEndpoints({
  endpoints: (b) => ({
    customers: b.query<CustomerList, { organizationId: string; page: number; search?: string; status?: string; customerTypeName?: string }>({
      query: ({ organizationId, page, search, status, customerTypeName }) => ({
        url: `/customers/${organizationId}`,
        params: { page, ...(search?.trim() ? { search: search.trim() } : {}), ...(status ? { status } : {}), ...(customerTypeName ? { customerTypeName } : {}) },
      }),
      transformResponse: (r: ApiSuccess<CustomerList>) => r.data,
      providesTags: (_r, _e, a) => [{ type: "Customer", id: a.organizationId }],
    }),
    saveCustomer: b.mutation<
      Customer,
      { organizationId: string; id?: string; input: CustomerInput }
    >({
      query: ({ organizationId, id, input }) => ({
        url: `/customers/${organizationId}${id ? `/${id}` : ""}`,
        method: id ? "PATCH" : "POST",
        body: input,
      }),
      transformResponse: (r: ApiSuccess<Customer>) => r.data,
      invalidatesTags: (_r, _e, a) => [
        { type: "Customer", id: a.organizationId },
      ],
    }),
    customerInvites: b.query<
      { invitations: CustomerInvite[]; page: number },
      { id: string; page: number }
    >({
      query: ({ id, page }) => ({
        url: `/customer-invitations/${id}`,
        params: { page },
      }),
      transformResponse: (
        r: ApiSuccess<{ invitations: CustomerInvite[]; page: number }>,
      ) => r.data,
      providesTags: (_r, _e, a) => [
        { type: "Customer", id: `invites-${a.id}` },
      ],
    }),
    inviteCustomer: b.mutation<
      CustomerInvite,
      { id: string; email: string; role: CustomerRole }
    >({
      query: ({ id, ...body }) => ({
        url: `/customer-invitations/${id}`,
        method: "POST",
        body,
      }),
      transformResponse: (r: ApiSuccess<CustomerInvite>) => r.data,
      invalidatesTags: (_r, _e, a) => [
        { type: "Customer", id: `invites-${a.id}` },
      ],
    }),
    manageCustomerInvite: b.mutation<
      CustomerInvite,
      { id: string; inviteId: string; action: "resend" | "revoke" }
    >({
      query: ({ id, inviteId, action }) => ({
        url: `/customer-invitations/${id}/${inviteId}/${action}`,
        method: "POST",
      }),
      transformResponse: (r: ApiSuccess<CustomerInvite>) => r.data,
      invalidatesTags: (_r, _e, a) => [
        { type: "Customer", id: `invites-${a.id}` },
      ],
    }),
    customerMembers: b.query<CustomerMembers, string>({
      query: (id) => `/customers/${id}/members`,
      transformResponse: (r: ApiSuccess<CustomerMembers>) => r.data,
      providesTags: (_r, _e, id) => [{ type: "Customer", id: `members-${id}` }],
    }),
    updateCustomerMember: b.mutation<
      CustomerMember,
      {
        id: string;
        memberId: string;
        change:
          | { role: CustomerRole }
          | { status: "ACTIVE" | "SUSPENDED" | "REMOVED" };
      }
    >({
      query: ({ id, memberId, change }) => ({
        url: `/customers/${id}/members/${memberId}`,
        method: "POST",
        body: change,
      }),
      transformResponse: (r: ApiSuccess<CustomerMember>) => r.data,
      invalidatesTags: (_r, _e, a) => [
        { type: "Customer", id: `members-${a.id}` },
      ],
    }),
  }),
});
export const {
  useCustomersQuery,
  useSaveCustomerMutation,
  useCustomerInvitesQuery,
  useInviteCustomerMutation,
  useManageCustomerInviteMutation,
  useCustomerMembersQuery,
  useUpdateCustomerMemberMutation,
} = customersApi;
