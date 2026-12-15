import { baseApi } from "./baseApi";
import type { ApiSuccess } from "@/lib/api/api.types";
export type GoogleFlow =
  | "register"
  | "employee-invitation"
  | "customer-invitation";
interface Grant {
  email: string;
  organizationName?: string;
  customerName?: string;
  role?: string;
}
interface Names {
  firstName: string;
  lastName: string;
}
type Completion =
  | { flow: "register"; input: Names & { organization: { name: string } } }
  | { flow: Exclude<GoogleFlow, "register">; input: Names };
export const googleOnboardingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    startGoogleInvitation: build.mutation<
      { authorizationUrl: string },
      { flow: Exclude<GoogleFlow, "register">; token: string }
    >({
      query: ({ flow, token }) => ({
        url: `/auth/google/${flow}/start`,
        method: "POST",
        body: { token },
      }),
      transformResponse: (response: ApiSuccess<{ authorizationUrl: string }>) =>
        response.data,
    }),
    googleGrant: build.query<Grant, GoogleFlow>({
      query: (flow) => ({
        url: `/auth/google/${flow}/grant`,
        cache: "no-store",
      }),
      transformResponse: (response: ApiSuccess<Grant>) => response.data,
      keepUnusedDataFor: 0,
    }),
    completeGoogleOnboarding: build.mutation<
      { redirectUrl: string },
      Completion
    >({
      query: ({ flow, input }) => ({
        url: `/auth/google/${flow}/complete`,
        method: "POST",
        body: input,
      }),
      transformResponse: (response: ApiSuccess<{ redirectUrl: string }>) =>
        response.data,
    }),
  }),
});
export const {
  useStartGoogleInvitationMutation,
  useGoogleGrantQuery,
  useCompleteGoogleOnboardingMutation,
} = googleOnboardingApi;
