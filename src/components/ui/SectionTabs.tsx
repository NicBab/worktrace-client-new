"use client";
import type { LucideIcon } from "lucide-react";
export function SectionTabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: readonly { key: T; label: string; icon: LucideIcon }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {tabs.map(({ key, label, icon: Icon }) => (
        <button
          type="button"
          key={key}
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium wt-focus-ring ${value === key ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent hover:text-foreground"}`}
        >
          <Icon className="size-4" />
          {label}
        </button>
      ))}
    </nav>
  );
}
