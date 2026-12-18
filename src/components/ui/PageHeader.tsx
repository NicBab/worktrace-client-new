"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
export function PageHeader({
  title,
  description,
  breadcrumbs,
  icon,
  actions,
  onBack,
}: {
  title: string;
  description: string;
  breadcrumbs: string[];
  icon?: ReactNode;
  actions?: ReactNode;
  onBack?: () => void;
}) {
  const router = useRouter();
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div className="min-w-0 flex-1 space-y-1.5">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
        >
          <button
            className="inline-flex items-center gap-1 hover:text-foreground"
            onClick={onBack ?? (() => router.back())}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
          {breadcrumbs.length > 0 && <span>/</span>}
          {breadcrumbs.map((b, i) => (
            <span
              key={b}
              className={i === breadcrumbs.length - 1 ? "text-foreground" : ""}
            >
              {i > 0 && <span className="mr-2 text-muted-foreground">/</span>}
              {b}
            </span>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          {icon && (
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              {icon}
            </div>
          )}
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
        </div>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">{actions}</div>
    </header>
  );
}
