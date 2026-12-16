import { clientEnv } from "@/config/env";
import type { ApiSuccess } from "@/lib/api/api.types";
import type { LoginInput, MfaChallenge, MfaEnrollment, MfaResult } from "../auth.types";

// Keep passwords, setup keys and recovery codes out of Redux action history.
async function post<T>(path: string, body: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${clientEnv.apiUrl}/auth/mfa/${path}`, {
      method: "POST", credentials: "include", cache: "no-store",
      headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
  } catch { throw { status: "FETCH_ERROR" }; }
  if (!response.ok) throw { status: response.status };
  const result: ApiSuccess<T> = await response.json();
  return result.data;
}
export const mfaLogin = (input: LoginInput) => post<MfaChallenge | MfaResult>("login", input);
export const mfaEnroll = () => post<MfaEnrollment>("enroll", {});
export const mfaConfirm = (input: { code: string; rememberDevice: boolean }) => post<MfaResult>("enroll/confirm", input);
export const mfaVerify = (input: { code: string; method: "TOTP" | "RECOVERY"; rememberDevice: boolean }) => post<MfaResult>("verify", input);
export const invitationLogin = (input: { email: string; password: string }) => post<{ invitationOnly: true }>("invitation/login", input);

export interface Replacement { approval: string; uri: string; expiresAt: string }
export const requestRecoveryEmail = () => post<{ expiresAt: string }>("recovery/email/request", {});
export const verifyRecoveryEmail = (code: string) => post<Replacement>("recovery/email/verify", { code });
export const beginSelfRecovery = (code: string, method: "TOTP" | "RECOVERY") => post<Replacement>("recovery/self", { code, method });
export const confirmRecovery = (approval: string, code: string) => post<{ recoveryCodes: string[]; signInRequired?: true; redirectUrl?: string }>("recovery/confirm", { approval, code });
