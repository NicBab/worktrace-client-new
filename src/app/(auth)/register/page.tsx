import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
export default function Page() {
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
      <RegisterForm />
    </AuthShell>
  );
}
