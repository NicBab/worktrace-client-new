"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "@/store/api/authApi";
import { Button } from "@/components/ui/Button";
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);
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
      <label className="block space-y-2">
        <span>Password</span>
        <input
          className="h-12 w-full rounded-lg border bg-background px-3 wt-focus-ring"
          type={show ? "text" : "password"}
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <button
        type="button"
        className="text-sm text-primary"
        onClick={() => setShow((v) => !v)}
      >
        {show ? "Hide password" : "Show password"}
      </button>
      <Link
        href="/forgot-password"
        className="block text-right text-sm text-primary"
      >
        Forgot password?
      </Link>
      <Button type="submit" disabled={isLoading} className="h-12 w-full">
        {isLoading ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
