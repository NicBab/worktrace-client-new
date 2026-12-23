import type { ReactNode } from "react";
import { panel } from "../dlr.types";

export function DlrSection({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={panel}>
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-3">
        <div>
          <h2 className="text-sm font-medium">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {action}
      </header>
      <div className="space-y-3 p-3">{children}</div>
    </section>
  );
}
