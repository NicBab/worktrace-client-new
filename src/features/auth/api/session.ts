import { authApi } from "@/store/api/authApi";

import type { AppDispatch } from "@/store/store";
import type { AuthenticationResult } from "../auth.types";

let pending: Promise<AuthenticationResult> | undefined;

export function restoreSession(
  dispatch: AppDispatch,
): Promise<AuthenticationResult> {
  if (pending) {
    return pending;
  }

  pending = dispatch(
    authApi.endpoints.currentUser.initiate("office", {
      subscribe: false,
      forceRefetch: true,
    }),
  )
    .unwrap()
    .finally(() => {
      pending = undefined;
    });

  return pending;
}
