import type { ButtonHTMLAttributes } from "react";

export function Switch({
  checked,
  onCheckedChange,
  className = "",
  ...props
}: Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> & {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <button
      {...props}
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors wt-focus-ring disabled:opacity-50 ${checked ? "bg-primary" : "bg-muted-foreground/30"} ${className}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 size-4 rounded-full bg-background transition-transform ${checked ? "translate-x-4" : ""}`}
      />
    </button>
  );
}
