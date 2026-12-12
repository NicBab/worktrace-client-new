import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
export default function Page() {
  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Request a secure password reset token."
      footer={
        <Link href="/login" className="text-primary">
          Back to sign in
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
