"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { AuthField } from "./AuthField";
import { AuthFeedback } from "./AuthFeedback";
import { useRegisterMutation } from "@/store/api/authApi";
import { accountError, passwordError } from "../auth.utils";
import { GoogleLoginButton } from "./GoogleLoginButton";
import { clientEnv } from "@/config/env";
import { VerifyEmailForm } from "./VerifyEmailForm";
export function RegisterForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [registered, setRegistered] = useState(false);
  const [register, { isLoading }] = useRegisterMutation();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const invalid = passwordError(password, confirmation);
    if (invalid) {
      setError(invalid);
      return;
    }
    setError("");
    try {
      await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        password,
        organization: { name: name.trim() },
      }).unwrap();
      setPassword("");
      setConfirmation("");
      setRegistered(true);
    } catch (error: unknown) {
      setError(
        accountError(
          error,
          "Registration failed. Check your details or try email verification if you already registered.",
        ),
      );
    }
  }
  if (registered) return <VerifyEmailForm initialEmail={email} />;
  return (
    <form onSubmit={submit} className="space-y-4">
      <AuthFeedback error={error} />
      <GoogleLoginButton
        disabled={isLoading}
        label="Register with Google"
        onClick={() =>
          window.location.assign(
            `${clientEnv.apiUrl}/auth/google/register/start`,
          )
        }
      />
      <p className="text-center text-sm text-muted-foreground">
        Or register with email
      </p>
      <div className="grid grid-cols-2 gap-3">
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
      </div>
      <AuthField
        label="Work email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <AuthField
        label="Company name"
        required
        maxLength={150}
        autoComplete="organization"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <AuthField
        label="Password"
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
        value={confirmation}
        onChange={(e) => setConfirmation(e.target.value)}
      />
      <Button type="submit" disabled={isLoading} className="w-full h-11">
        {isLoading ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
