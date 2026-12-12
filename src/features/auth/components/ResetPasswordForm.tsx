"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { AuthFeedback } from "./AuthFeedback";
import { useRouter } from "next/navigation";
import { useResetPasswordMutation } from "@/store/api/authApi";
import { accountError, passwordError } from "../auth.utils";
export function ResetPasswordForm({ initialToken }: { initialToken: string }) {
  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [reset, { isLoading }] = useResetPasswordMutation();
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const invalid = passwordError(password, confirmPassword);
    if (invalid) {
      setError(invalid);
      return;
    }
    setError("");
    try {
      await reset({ token: token.trim(), password, confirmPassword }).unwrap();
      router.replace("/login");
    } catch (error: unknown) {
      setError(
        accountError(
          error,
          "Unable to reset password. Check that your token is valid and has not expired.",
        ),
      );
    }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      <AuthFeedback error={error} />
      {!initialToken && (
        <AuthField
          label="Reset token from email"
          required
          pattern="[a-f0-9]{128}"
          maxLength={128}
          autoComplete="off"
          value={token}
          onChange={(e) => setToken(e.target.value.trim())}
        />
      )}
      <AuthField
        label="New password"
        type="password"
        required
        minLength={12}
        maxLength={72}
        autoComplete="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <AuthField
        label="Confirm password"
        type="password"
        required
        autoComplete="new-password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
      <Button type="submit" disabled={isLoading} className="w-full h-11">
        {isLoading ? "Resetting…" : "Reset password"}
      </Button>
    </form>
  );
}
