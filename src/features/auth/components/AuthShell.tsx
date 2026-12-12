import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-background">
      <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r bg-linear-to-br from-primary/10 to-transparent p-10 lg:flex">
        <Logo />
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold tracking-tight">
            Every Job. Every Hour.
            <br />
            Every Document. Tracked.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            WorkTrace connects the entire field-service lifecycle into one
            auditable system — from dispatch to safety, reporting, approval,
            billing, and analytics.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "Dispatch",
              "Safety",
              "Execute",
              "Report",
              "Approve",
              "Bill",
              "Analyze",
            ].map((step) => (
              <span
                key={step}
                className="rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground"
              >
                {step}
              </span>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">WorkTrace</p>
      </section>
      <section className="flex flex-1 items-center justify-center px-4 py-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex justify-center lg:hidden">
            <Logo />
          </div>
          <div className="mb-7 text-center">
            <h1 className="text-xl font-semibold">{title}</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
          </div>
          <div className="wt-elevated p-6">{children}</div>
          {footer && (
            <div className="mt-5 text-center text-sm text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
