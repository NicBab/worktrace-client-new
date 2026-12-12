import { AuthShell } from "@/features/auth/components/AuthShell";
import { AcceptInvitationForm } from "@/features/auth/components/AcceptInvitationForm";
export const metadata = { referrer: "no-referrer" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return (
    <AuthShell
      title="Accept employee invitation"
      subtitle="Join your Worktrace team securely."
    >
      <AcceptInvitationForm
        kind="employee"
        token={typeof token === "string" ? token : ""}
      />
    </AuthShell>
  );
}
