import type { ReactNode } from "react";

export function SettingsField({
  label,
  children,
  help,
}: {
  label: string;
  children: ReactNode;
  help?: string;
}) {
  return (
    <label className="block min-w-0 space-y-1.5 text-sm">
      <span>{label}</span>
      {children}
      {help && (
        <span className="block text-xs text-muted-foreground">{help}</span>
      )}
    </label>
  );
}
