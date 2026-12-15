import Link from "next/link";
import { AuthShell } from "@/features/auth/components/AuthShell";
import { LoginForm } from "@/features/auth/components/LoginForm";
export default async function Page({ searchParams }: { searchParams: Promise<{ googleError?: string | string[] }> }) {
  const { googleError } = await searchParams;
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your Worktrace account"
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
      <LoginForm googleError={typeof googleError === "string" ? googleError : undefined} />
    </AuthShell>
  );
}
