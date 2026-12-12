import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { VerifyEmailForm } from "@/features/auth/components/VerifyEmailForm";
export default function Page() {
  return (
    <AuthShell
      title="Verify your email"
      subtitle="Enter the verification code sent to your email."
      footer={
        <Link href="/login" className="text-primary">
          Back to sign in
        </Link>
      }
    >
      <VerifyEmailForm />
    </AuthShell>
  );
}
