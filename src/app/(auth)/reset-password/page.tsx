import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
export default function Page() {
  return <AuthShell title="Reset your password" subtitle="Enter the token from your email and choose a new password." footer={<Link href="/login" className="text-primary">Back to sign in</Link>}><ResetPasswordForm /></AuthShell>;
}
