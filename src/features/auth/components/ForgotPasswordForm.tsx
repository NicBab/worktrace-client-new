"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { AuthFeedback } from "./AuthFeedback";
import Link from "next/link";
import { useRequestPasswordResetMutation } from "@/store/api/authApi";
import { accountError } from "../auth.utils";
export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [requestReset, { isLoading }] = useRequestPasswordResetMutation();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    try {
      const result = await requestReset({ email: email.trim() }).unwrap();
      setMessage(result.message);
    } catch (error: unknown) {
      setError(accountError(error, "Unable to request a password reset."));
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
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Button type="submit" disabled={isLoading} className="w-full h-11">
        {isLoading ? "Sending…" : "Send reset token"}
      </Button>
      <Link
        href="/reset-password"
        className="block text-center text-sm text-primary"
      >
        I already have a reset token
      </Link>
    </form>
  );
}
