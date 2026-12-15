"use client";
import { useState, type FormEvent } from "react";
import { useLinkGoogleMutation } from "@/store/api/authApi";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
export function GoogleAccountLink() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [linkGoogle, { isLoading }] = useLinkGoogleMutation();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const result = await linkGoogle({ password }).unwrap();
      const url = new URL(result.authorizationUrl);
      if (url.origin !== "https://accounts.google.com")
        throw new Error("Invalid authorization URL");
      window.location.assign(url.href);
    } catch {
      setError(
        "Unable to start Google linking. Check your password and session, then try again.",
      );
    } finally {
      setPassword("");
    }
  }
  return (
    <section className="max-w-xl space-y-4 rounded-xl border border-border bg-card p-5">
      <h2 className="text-lg font-semibold">Google sign-in</h2>
      <p className="text-sm text-muted-foreground">
        Link a Google account with the same verified email as your Worktrace
        account. Confirm your current password to continue.
      </p>
      <form onSubmit={submit} className="space-y-4">
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <AuthField
          label="Current password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={isLoading}
        />
        <Button type="submit" disabled={isLoading || !password}>
          {isLoading ? "Connecting…" : "Link Google account"}
        </Button>
      </form>
    </section>
  );
}
