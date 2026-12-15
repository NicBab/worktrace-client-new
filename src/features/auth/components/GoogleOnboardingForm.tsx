"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import {
  useGoogleGrantQuery,
  useCompleteGoogleOnboardingMutation,
  type GoogleFlow,
} from "@/store/api/googleOnboardingApi";
import { AuthField } from "./AuthField";
import { AuthFeedback } from "./AuthFeedback";
import { accountError } from "../auth.utils";
export function GoogleOnboardingForm({ flow }: { flow: GoogleFlow }) {
  const { data, isFetching, isError, refetch } = useGoogleGrantQuery(flow, {
    refetchOnMountOrArgChange: true,
  });
  const [complete, { isLoading }] = useCompleteGoogleOnboardingMutation();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [redirecting, setRedirecting] = useState(false);
  const owner = flow === "register";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!data || isFetching || isError || isLoading || redirecting) return;
    setError("");
    const names = { firstName: firstName.trim(), lastName: lastName.trim() };
    try {
      const result = await complete(
        flow === "register"
          ? { flow, input: { ...names, organization: { name: name.trim() } } }
          : { flow, input: names },
      ).unwrap();
      setRedirecting(true);
      window.location.replace(result.redirectUrl);
    } catch (failure) {
      setError(
        accountError(
          failure,
          "Unable to complete Google onboarding. Check your details or restart using your original link.",
        ),
      );
    }
  }
  if (isFetching)
    return (
      <p role="status" className="text-sm text-muted-foreground">
        Verifying your Google account…
      </p>
    );
  if (isError || !data)
    return (
      <div className="space-y-4">
        <AuthFeedback
          error={
            owner
              ? "Google registration could not be verified. Restart registration or retry."
              : "Google invitation could not be verified. Reopen your original invitation or request a new one."
          }
        />
        <Button type="button" className="w-full" onClick={() => void refetch()}>
          Retry verification
        </Button>
        <Link
          className="block text-center text-sm text-primary"
          href={owner ? "/register" : "/login"}
        >
          {owner ? "Restart registration" : "Back to sign in"}
        </Link>
      </div>
    );
  return (
    <form onSubmit={submit} className="space-y-4">
      <AuthFeedback
        error={error}
        message="Google email verified. Complete your details, then sign in with Google."
      />
      <AuthField
        label="Verified email"
        type="email"
        value={data.email}
        readOnly
      />
      {data.organizationName && (
        <p className="text-sm">Organization: {data.organizationName}</p>
      )}
      {data.customerName && (
        <p className="text-sm">Customer: {data.customerName}</p>
      )}
      {data.role && <p className="text-sm">Assigned role: {data.role}</p>}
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
      {owner && (
        <>
          <AuthField
            label="Company name"
            required
            maxLength={150}
            autoComplete="organization"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </>
      )}
      <Button
        type="submit"
        disabled={isLoading || redirecting}
        className="w-full h-11"
      >
        {isLoading || redirecting
          ? "Completing…"
          : owner
            ? "Create organization"
            : "Accept invitation"}
      </Button>
    </form>
  );
}
