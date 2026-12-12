import type { InputHTMLAttributes } from "react";
export function AuthField({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block space-y-2 text-sm">
      <span>{label}</span>
      <input
        {...props}
        className="h-11 w-full rounded-lg border bg-background px-3 wt-focus-ring"
      />
    </label>
  );
}
