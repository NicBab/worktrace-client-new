"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { AuthFeedback } from "./AuthFeedback";
import { useRouter } from "next/navigation";
import {
  useVerifyEmailMutation,
  useResendEmailVerificationMutation,
} from "@/store/api/authApi";
import { accountError } from "../auth.utils";
export function VerifyEmailForm({
  initialEmail = "",
}: {
  initialEmail?: string;
}) {
  const [email, setEmail] = useState(initialEmail);
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState(
    initialEmail ? "Check your email for the six-digit verification code." : "",
  );
  const [verify, { isLoading }] = useVerifyEmailMutation();
  const [resend, { isLoading: resending }] =
    useResendEmailVerificationMutation();
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      await verify({ email: email.trim(), token }).unwrap();
      router.replace("/login");
    } catch (error: unknown) {
      setError(accountError(error, "Invalid or expired verification code."));
    }
  }
  async function sendAgain() {
    setError("");
    setMessage("");
    try {
      const result = await resend({ email: email.trim() }).unwrap();
      setMessage(result.message);
    } catch (error: unknown) {
      setError(accountError(error, "Unable to resend the code."));
    }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <AuthFeedback error={error} message={message} />
      <AuthField
        label="Email"
        type="email"
        required
        maxLength={254}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <AuthField
        label="Verification code"
        required
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]{6}"
        maxLength={6}
        value={token}
        onChange={(e) => setToken(e.target.value.replace(/[^0-9]/g, ""))}
      />
      <Button
        type="submit"
        disabled={isLoading || resending}
        className="w-full h-11"
      >
        {isLoading ? "Verifying…" : "Verify email"}
      </Button>
      <button
        type="button"
        disabled={!email.trim() || isLoading || resending}
        onClick={sendAgain}
        className="w-full text-sm text-primary disabled:opacity-50"
      >
        {resending ? "Sending…" : "Resend code"}
      </button>
    </form>
  );
}
