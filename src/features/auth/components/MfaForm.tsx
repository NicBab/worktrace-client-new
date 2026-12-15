"use client";
import { useState, type FormEvent } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { accountError } from "../auth.utils";
import type { MfaPurpose, MfaResult } from "../auth.types";
import { mfaEnroll, mfaConfirm, mfaVerify } from "../api/mfa";
import { useMfaRequest } from "../api/useMfaRequest";

import { RecoveryForm } from "./RecoveryForm";

export function MfaForm({ purpose }: { purpose: MfaPurpose }) {
  const [enroll, { isLoading: enrolling }] = useMfaRequest(mfaEnroll);
  const [confirm, { isLoading: confirming }] = useMfaRequest(mfaConfirm);
  const [verify, { isLoading: verifying }] = useMfaRequest(mfaVerify);
  const [rememberDevice, setRememberDevice] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [secret, setSecret] = useState("");
  const [enrollmentUri, setEnrollmentUri] = useState("");
  const [code, setCode] = useState("");
  const [method, setMethod] = useState<"TOTP" | "RECOVERY">("TOTP");
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState<MfaResult>();
  const busy = enrolling || confirming || verifying;
  const enrollment = purpose === "ENROLLMENT";
  async function begin() {
    setError("");
    try {
      const result = await enroll();
      const key = new URL(result.uri).searchParams.get("secret");
      if (!key) throw new Error("Missing setup key");
      setSecret(key);
      setEnrollmentUri(result.uri);
    } catch (failure) { setError(accountError(failure, "Unable to start setup. Return to sign in if your challenge has expired.")); }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const result = enrollment ? await confirm({ code, rememberDevice }) : await verify({ code, method, rememberDevice });
      setCode(""); setSecret(""); setEnrollmentUri("");
      if (result.recoveryCodes?.length) setCompleted(result);
      else window.location.replace(result.redirectUrl);
    } catch (failure) { setError(accountError(failure, "Invalid code or expired challenge. Try again or return to sign in.")); }
  }
  if (recovering) return <RecoveryForm />;
  if (completed) return <div className="space-y-4">
    <h2 className="text-lg font-semibold">Save your recovery codes</h2>
    <p className="text-sm text-muted-foreground">Each code can be used once. Store them securely in case you lose access to your authenticator.</p>
    <div className="grid gap-2 rounded-lg border p-3 font-mono text-xs select-all break-all">{completed.recoveryCodes?.map((value) => <span key={value}>{value}</span>)}</div>
    <Button type="button" className="h-12 w-full" onClick={() => {
      const url = URL.createObjectURL(new Blob([(completed.recoveryCodes ?? []).join("\n")], { type: "text/plain" }));
      const link = document.createElement("a"); link.href = url; link.download = "worktrace-recovery-codes.txt"; link.click(); URL.revokeObjectURL(url);
    }}>Download codes</Button>
    <Button className="h-12 w-full" onClick={() => window.location.replace(completed.redirectUrl)}>Continue to Worktrace</Button>
  </div>;
  return <div className="space-y-4">
    <h2 className="text-lg font-semibold">{enrollment ? "Set up two-factor authentication" : "Verify your identity"}</h2>
    {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-destructive">{error}</p>}
    {enrollment && !secret ? <Button className="h-12 w-full" disabled={busy} onClick={() => void begin()}>Set up authenticator</Button> : <form onSubmit={submit} className="space-y-4">
      {enrollment && <div className="space-y-3 text-sm">
        <p>Open your authenticator app, add a new account and scan this QR code. Enter the six-digit code shown in the app below.</p>
        {enrollmentUri && <div className="mx-auto w-fit max-w-full rounded-lg bg-white p-2">
          <QRCodeSVG value={enrollmentUri} size={208} level="M" marginSize={4} bgColor="#ffffff" fgColor="#000000" title="Authenticator enrollment QR code" style={{ maxWidth: "100%", height: "auto" }} />
        </div>}
        <details className="rounded-lg border p-3">
          <summary className="cursor-pointer text-primary">Can't scan? Enter setup key manually</summary>
          <p className="mt-2 break-all font-mono select-all">{secret}</p>
        </details>
      </div>}
      <AuthField label={method === "RECOVERY" ? "Recovery code" : "Authenticator code"} value={code} onChange={(e) => setCode(e.target.value)} required autoComplete="one-time-code" inputMode={method === "TOTP" ? "numeric" : "text"} pattern={method === "TOTP" ? "[0-9]{6}" : undefined} maxLength={method === "TOTP" ? 6 : 128} disabled={busy} />
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={rememberDevice} onChange={e => setRememberDevice(e.target.checked)} disabled={busy} /> Remember this device for 30 days</label>
      <Button type="submit" className="h-12 w-full" disabled={busy}>{busy ? "Verifying…" : "Verify"}</Button>
      {!enrollment && <button type="button" className="text-sm text-primary" disabled={busy} onClick={() => { setMethod(method === "TOTP" ? "RECOVERY" : "TOTP"); setCode(""); setError(""); }}>{method === "TOTP" ? "Use a recovery code" : "Use authenticator code"}</button>}
    </form>}
    {!enrollment && <button type="button" className="block text-sm text-primary" disabled={busy} onClick={() => setRecovering(true)}>Can't access your authenticator? / Replace authenticator</button>}
    <a href="/login" className="block text-sm text-primary">Return to sign in</a>
  </div>;
}
