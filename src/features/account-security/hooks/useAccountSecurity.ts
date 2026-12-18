"use client";
import { useEffect, useState } from "react";
import {
  securityRequest,
  type SecurityOverview,
} from "@/features/account-security/security.api";
import type {
  SecurityAction,
  SecurityConfirmation,
} from "@/features/account-security/account-security.types";
import {
  useRequestPasswordResetMutation,
  useLogoutMutation,
} from "@/store/api/authApi";
import { useAppDispatch } from "@/store/hooks";
import { baseApi } from "@/store/api/baseApi";
import { clearWorkspace } from "@/store/slices/workspaceSlice";

const loadError =
  "Unable to load account security. Sign in again if your session expired.";
export function useAccountSecurity() {
  const [data, setData] = useState<SecurityOverview>();
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [action, setAction] = useState<SecurityAction>();
  const [codes, setCodes] = useState<string[]>();
  const [resetPassword, { isLoading: resetting }] =
    useRequestPasswordResetMutation();
  const [logout, { isLoading: signingOut }] = useLogoutMutation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    let active = true;
    void securityRequest<SecurityOverview>()
      .then((result) => {
        if (active) setData(result);
      })
      .catch(() => {
        if (active) setError(loadError);
      });
    return () => {
      active = false;
    };
  }, []);

  async function reload() {
    setError("");
    try {
      setData(await securityRequest<SecurityOverview>());
    } catch {
      setError(loadError);
    }
  }

  function choose(next: SecurityAction) {
    setAction(next);
    setActionError("");
    setNotice("");
    setCodes(undefined);
  }
  function cancel() {
    if (busy) return;
    setAction(undefined);
    setActionError("");
  }

  async function confirm(values: SecurityConfirmation) {
    if (!action || busy) return;
    setBusy(true);
    setActionError("");
    try {
      const result = await securityRequest<{
        signInRequired?: boolean;
        recoveryCodes?: string[];
      }>(action.path, {
        code: values.code,
        ...(action.id ? { id: action.id } : {}),
        ...(action.path === "/password"
          ? {
              password: values.password,
              confirmPassword: values.confirmPassword,
              ...(data?.hasPassword
                ? { currentPassword: values.currentPassword }
                : {}),
            }
          : {}),
      });
      setAction(undefined);
      if (result.signInRequired) {
        window.location.replace("/login");
        return;
      }
      setCodes(result.recoveryCodes);
      await reload();
    } catch {
      setActionError(
        "Unable to complete action. Check your credentials and use a fresh authenticator code.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function sendResetLink() {
    if (!data?.email || resetting) return;
    setError("");
    setNotice("");
    try {
      await resetPassword({ email: data.email }).unwrap();
      setNotice(
        "If a password reset is available for this account, a reset link will be emailed to you.",
      );
    } catch {
      setError("Unable to request a password reset. Please try again.");
    }
  }
  async function signOut() {
    if (signingOut) return;
    setError("");
    setNotice("");
    try {
      await logout().unwrap();
      dispatch(clearWorkspace());
      dispatch(baseApi.util.resetApiState());
      window.location.replace("/login");
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  }
  return {
    data,
    error,
    notice,
    busy,
    action,
    actionError,
    codes,
    resetting,
    signingOut,
    reload,
    choose,
    cancel,
    confirm,
    sendResetLink,
    signOut,
    dismissCodes: () => setCodes(undefined),
  };
}
