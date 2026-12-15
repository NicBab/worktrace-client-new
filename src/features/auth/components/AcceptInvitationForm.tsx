"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { AuthFeedback } from "./AuthFeedback";
import { passwordError, accountError } from "../auth.utils";
import {
  useAcceptInvitationMutation,
  type InvitationKind,
} from "@/store/api/invitationAcceptanceApi";
import { useLoginMutation } from "@/store/api/authApi";
import { GoogleLoginButton } from "./GoogleLoginButton";
import { useStartGoogleInvitationMutation } from "@/store/api/googleOnboardingApi";
import type { Portal } from "../auth.types";

export function AcceptInvitationForm({
  kind,
  token,
}: {
  kind: InvitationKind;
  token: string;
}) {
  const [existing, setExisting] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [portal, setPortal] = useState<Portal>(
    kind === "customer" ? "customer" : "office",
  );
  const [accept, { isLoading: accepting }] = useAcceptInvitationMutation();
  const [login, { isLoading: signingIn }] = useLoginMutation();
  const [busy, setBusy] = useState(false);
  const [startGoogle, { isLoading: startingGoogle }] =
    useStartGoogleInvitationMutation();
  async function google() {
    setError("");
    setBusy(true);
    try {
      const result = await startGoogle({
        flow:
          kind === "customer" ? "customer-invitation" : "employee-invitation",
        token,
      }).unwrap();
      window.location.assign(result.authorizationUrl);
    } catch (failure) {
      setError(
        accountError(
          failure,
          "Unable to start Google onboarding. Check your invitation or request a new one.",
        ),
      );
      setBusy(false);
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (!accepted) {
        if (!existing) {
          const invalid = passwordError(password, confirmPassword);
          if (invalid) {
            setError(invalid);
            return;
          }
        }
        if (existing)
          await login({ email, password, portal, invitation: true }).unwrap();
        const result = await accept({
          kind,
          input: existing
            ? { mode: "existing", token }
            : {
                mode: "new",
                token,
                firstName,
                lastName,
                password,
                confirmPassword,
              },
        }).unwrap();
        const nextPortal: Portal =
          kind === "customer"
            ? "customer"
            : ["OWNER", "ADMIN", "MANAGER", "ACCOUNTING"].includes(result.role)
              ? "office"
              : "employee";
        setPortal(nextPortal);
        setAccepted(true);
        if (!existing) return;
        const session = await login({
          email,
          password,
          portal: nextPortal,
        }).unwrap();
        window.location.replace(
          session.portal === "office" ? "/dashboard" : session.redirectUrl,
        );
      } else {
        const session = await login({ email, password, portal }).unwrap();
        window.location.replace(
          session.portal === "office" ? "/dashboard" : session.redirectUrl,
        );
      }
    } catch (failure) {
      const status =
        typeof failure === "object" && failure !== null && "status" in failure
          ? failure.status
          : undefined;
      setError(
        status === 409
          ? "An account or membership already exists. Try signing in with the invited email."
          : status === 403
            ? "Sign in with the invited email address."
            : accountError(
                failure,
                "Unable to complete this step. Check your credentials or request a new invitation.",
              ),
      );
    } finally {
      setBusy(false);
    }
  }
  if (!/^[a-f0-9]{128}$/.test(token))
    return (
      <AuthFeedback error="Invalid invitation link. Request a new invitation from your administrator." />
    );
  return (
    <form onSubmit={submit} className="space-y-4">
      <AuthFeedback error={error} />
      {!accepted && (
        <>
          <GoogleLoginButton
            disabled={busy || accepting || signingIn || startingGoogle}
            label="Accept with Google"
            onClick={() => void google()}
          />
          <p className="text-center text-sm text-muted-foreground">
            Or continue with email
          </p>
        </>
      )}
      {accepted && (
        <p role="status" className="text-sm text-primary">
          Invitation accepted. Sign in with your invited email to continue.
        </p>
      )}
      {!accepted && !existing && (
        <>
          <AuthField
            label="First name"
            required
            maxLength={100}
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <AuthField
            label="Last name"
            required
            maxLength={100}
            autoComplete="family-name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </>
      )}
      {(existing || accepted) && (
        <AuthField
          label="Invited email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      )}
      <AuthField
        label="Password"
        type="password"
        required
        autoComplete={
          existing || accepted ? "current-password" : "new-password"
        }
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      {!existing && !accepted && (
        <AuthField
          label="Confirm password"
          type="password"
          required
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      )}
      <Button
        type="submit"
        className="w-full h-11"
        disabled={busy || accepting || signingIn}
      >
        {busy
          ? "Please wait…"
          : accepted
            ? "Sign in"
            : existing
              ? "Sign in and accept"
              : "Create account and accept"}
      </Button>
      {!accepted && (
        <button
          type="button"
          disabled={busy}
          className="w-full cursor-pointer disabled:cursor-not-allowed text-sm text-primary"
          onClick={() => {
            setExisting((v) => !v);
            setError("");
            setPassword("");
            setConfirmPassword("");
          }}
        >
          {existing
            ? "Create a new account"
            : "Already have an account? Sign in"}
        </button>
      )}
    </form>
  );
}
