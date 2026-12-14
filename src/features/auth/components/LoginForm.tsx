"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "@/store/api/authApi";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { GoogleLoginButton } from "./GoogleLoginButton";
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [login, { isLoading }] = useLoginMutation();
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    try {
      const result = await login({
        email,
        password,
        portal: "office",
      }).unwrap();
      if (result.portal === "office") router.replace("/dashboard");
      else window.location.assign(result.redirectUrl);
    } catch {
      setError(
        "Unable to sign in. Check your credentials and server connection.",
      );
    }
  }
  return (
    <form onSubmit={submit} className="space-y-4">
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-destructive/10 p-3 text-destructive"
        >
          {error}
        </p>
      )}
      <label className="block space-y-2">
        <span>Email</span>
        <input
          className="h-12 w-full rounded-lg border bg-background px-3 wt-focus-ring"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <AuthField label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <Link
        href="/forgot-password"
        className="block text-right text-sm text-primary"
      >
        Forgot password?
      </Link>
      <Button type="submit" disabled={isLoading} className="h-12 w-full">
        {isLoading ? "Signing in…" : "Sign in"}
      </Button>
      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
      </div>
      <GoogleLoginButton disabled={isLoading} />
    </form>
  );
}
