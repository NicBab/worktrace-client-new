import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
import type {
  EmployeeList,
  EmployeeRecord,
  EmployeeChange,
} from "@/features/employees/employee.types";
export const employeesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getEmployees: build.query<EmployeeList, string>({
      query: (id) => `/memberships/${id}`,
      transformResponse: (response: ApiSuccess<EmployeeList>) => response.data,
      providesTags: (_result, _error, id) => [{ type: "Membership", id }],
    }),
    updateEmployee: build.mutation<
      EmployeeRecord,
      { organizationId: string; id: string; change: EmployeeChange }
    >({
      query: ({ organizationId, id, change }) => ({
        url: `/memberships/${organizationId}/${id}`,
        method: "POST",
        body: change,
      }),
      transformResponse: (response: ApiSuccess<EmployeeRecord>) =>
        response.data,
      invalidatesTags: (_result, _error, { organizationId }) => [
        { type: "Membership", id: organizationId },
      ],
    }),
  }),
});
export const { useGetEmployeesQuery, useUpdateEmployeeMutation } = employeesApi;
