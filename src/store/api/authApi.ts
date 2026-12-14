import { baseApi } from "./baseApi";
import type {
  AuthenticationResult,
  LoginInput,
  Portal,
  RegisterInput,
  EmailInput,
  VerifyEmailInput,
  ResetPasswordInput,
} from "@/features/auth/auth.types";
import type { ApiSuccess, ApiMessage } from "@/lib/api/api.types";
export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    currentUser: build.query<AuthenticationResult, Portal>({
      query: (portal) => ({ url: "/auth/me", params: { portal } }),
      transformResponse: (response: ApiSuccess<AuthenticationResult>) =>
        response.data,
    }),
    linkGoogle: build.mutation<{ authorizationUrl: string }, { password: string }>({
      query: (body) => ({ url: "/auth/google/link", method: "POST", body }),
      transformResponse: (response: ApiSuccess<{ authorizationUrl: string }>) => response.data,
    }),
    login: build.mutation<AuthenticationResult, LoginInput>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      transformResponse: (response: ApiSuccess<AuthenticationResult>) =>
        response.data,
    }),
    refresh: build.mutation<AuthenticationResult, Portal>({
      query: (portal) => ({
        url: "/auth/refresh",
        method: "POST",
        body: { portal },
      }),
      transformResponse: (response: ApiSuccess<AuthenticationResult>) =>
        response.data,
    }),
    logout: build.mutation<ApiMessage, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
    register: build.mutation<{ verificationRequired: boolean }, RegisterInput>({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
      transformResponse: (
        response: ApiSuccess<{ verificationRequired: boolean }>,
      ) => response.data,
    }),
    verifyEmail: build.mutation<ApiMessage, VerifyEmailInput>({
      query: (body) => ({ url: "/auth/verify-email", method: "POST", body }),
    }),
    resendEmailVerification: build.mutation<ApiMessage, EmailInput>({
      query: (body) => ({
        url: "/auth/resend-email-verification",
        method: "POST",
        body,
      }),
    }),
    requestPasswordReset: build.mutation<ApiMessage, EmailInput>({
      query: (body) => ({
        url: "/auth/request-password-reset",
        method: "POST",
        body,
      }),
    }),
    resetPassword: build.mutation<ApiMessage, ResetPasswordInput>({
      query: (body) => ({ url: "/auth/reset-password", method: "POST", body }),
    }),
  }),
});
export const {
  useLoginMutation,
  useLinkGoogleMutation,
  useLogoutMutation,
  useRegisterMutation,
  useVerifyEmailMutation,
  useResendEmailVerificationMutation,
  useRequestPasswordResetMutation,
  useResetPasswordMutation,
} = authApi;
