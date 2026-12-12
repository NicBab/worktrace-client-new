import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";
export default function Page() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your account"
      footer={
        <>
          New to Worktrace?{" "}
          <Link href="/register" className="text-primary">
            Create an account
          </Link>
          <br />
          <Link href="/verify-email" className="text-primary">
            Verify your email
          </Link>
        </>
      }
    >
      <LoginForm />
    </AuthShell>
  );
}
