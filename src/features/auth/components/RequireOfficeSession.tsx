"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { restoreSession } from "../api/session";
import type { AuthenticationResult } from "../auth.types";
export function RequireOfficeSession({
  children,
}: {
  children: (session: AuthenticationResult) => ReactNode;
}) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [session, setSession] = useState<AuthenticationResult | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    restoreSession(dispatch)
      .then((result) => {
        if (!active) return;
        if (result.portal !== "office")
          window.location.assign(result.redirectUrl);
        else setSession(result);
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (
          typeof error === "object" &&
          error !== null &&
          "status" in error &&
          error.status === 401
        )
          router.replace("/login");
        else setFailed(true);
      });
    return () => {
      active = false;
    };
  }, [dispatch, router]);
  if (failed)
    return (
      <main className="grid min-h-screen place-items-center">
        <div role="alert">
          Unable to load your workspace.{" "}
          <a className="text-primary" href="/login">
            Return to sign in
          </a>
        </div>
      </main>
    );
  return session ? (
    children(session)
  ) : (
    <main className="grid min-h-screen place-items-center text-muted-foreground">
      Loading Worktrace…
    </main>
  );
}
