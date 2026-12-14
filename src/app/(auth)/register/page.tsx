import { GoogleOnboardingForm } from "@/features/auth/components/GoogleOnboardingForm";
import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
export default async function Page({ searchParams }: { searchParams: Promise<{ googleOnboarding?: string }> }) {
  const { googleOnboarding } = await searchParams;
  return (
    <AuthShell
      title="Create your account"
      subtitle="Set up your Worktrace organization."
      footer={
        <Link href="/login" className="text-primary">
          Back to sign in
        </Link>
      }
    >
      {googleOnboarding === "1" ? <GoogleOnboardingForm flow="register" /> : <RegisterForm />}
    </AuthShell>
  );
}
