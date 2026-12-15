import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

import { clientEnv } from "@/config/env";
import { clearWorkspace } from "@/store/slices/workspaceSlice";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: clientEnv.apiUrl,
  credentials: "include",
});

type ApiQuery = BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError>;

type QueryResult = Awaited<ReturnType<ApiQuery>>;

let pendingRefresh: Promise<QueryResult> | undefined;
let sessionVersion = 0;

const publicEndpoints = new Set([
  ...["register", "employee-invitation", "customer-invitation"].flatMap((flow) =>
    ["start", "grant", "complete"].map((step) => `/auth/google/${flow}/${step}`),
  ),
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/verify-email",
  "/auth/resend-email-verification",
  "/auth/request-password-reset",
  "/auth/reset-password",
  "/employee-invitations/accept",
  "/customer-invitations/accept",
]);

const baseQueryWithReauth: ApiQuery = async (args, api, extraOptions) => {
  const url = typeof args === "string" ? args : args.url;

  // A 401 from Google linking can mean incorrect password, not an expired session.
  // Do not retry a password confirmation or redirect the user on that response.
  if (publicEndpoints.has(url) || url === "/auth/google/link") {
    return rawBaseQuery(args, api, extraOptions);
  }

  if (pendingRefresh) {
    const refreshResult = await pendingRefresh;

    if (refreshResult.error) {
      return { error: refreshResult.error };
    }
  }

  const requestVersion = sessionVersion;

  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  if (requestVersion === sessionVersion) {
    if (!pendingRefresh) {
      pendingRefresh = Promise.resolve(
        rawBaseQuery(
          {
            url: "/auth/refresh",
            method: "POST",
            body: { portal: "office" },
          },
          api,
          extraOptions,
        ),
      )
        .then((refreshResult) => {
          if (!refreshResult.error) {
            sessionVersion += 1;
          }

          return refreshResult;
        })
        .finally(() => {
          pendingRefresh = undefined;
        });
    }

    const refreshResult = await pendingRefresh;

    if (refreshResult.error) {
      if (
        refreshResult.error.status === 401 ||
        refreshResult.error.status === 403
      ) {
        api.dispatch(clearWorkspace());

        if (typeof window !== "undefined") {
          window.location.replace("/login");
        }
      }

      return { error: refreshResult.error };
    }
  }

  result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    api.dispatch(clearWorkspace());

    if (typeof window !== "undefined") {
      window.location.replace("/login");
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",

  baseQuery: baseQueryWithReauth,

  tagTypes: [
    "Auth",
    "Organization",
    "Membership",
    "Customer",
    "MembershipInvitation",
    "Location",
  ],

  endpoints: () => ({}),
});
