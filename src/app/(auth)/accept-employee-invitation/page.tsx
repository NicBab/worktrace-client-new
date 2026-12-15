import { GoogleOnboardingForm } from "@/features/auth/components/GoogleOnboardingForm";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { AcceptInvitationForm } from "@/features/auth/components/AcceptInvitationForm";
export const metadata = { referrer: "no-referrer" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; googleOnboarding?: string }>;
}) {
  const { token, googleOnboarding } = await searchParams;
  return (
    <AuthShell
      title="Accept employee invitation"
      subtitle="Join your Worktrace team securely."
    >
      {googleOnboarding === "1" ? (
        <GoogleOnboardingForm flow="employee-invitation" />
      ) : (
        <AcceptInvitationForm
          kind="employee"
          token={typeof token === "string" ? token : ""}
        />
      )}
    </AuthShell>
  );
}
