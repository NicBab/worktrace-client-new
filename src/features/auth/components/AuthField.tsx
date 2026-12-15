"use client";
import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";
export function AuthField({
  label,
  type,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <label className="block space-y-2 text-sm">
      <span>{label}</span>
      <span className="relative block">
        <input
          {...props}
          type={password && visible ? "text" : type}
          className={`h-11 w-full rounded-lg border bg-background px-3 wt-focus-ring ${password ? "pr-11" : ""}`}
        />
        {password && (
          <button
            type="button"
            aria-label={
              visible
                ? `Hide ${label.toLowerCase()}`
                : `Show ${label.toLowerCase()}`
            }
            aria-pressed={visible}
            disabled={props.disabled}
            onClick={() => setVisible((v) => !v)}
            className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground wt-focus-ring"
          >
            {visible ? (
              <EyeOff size={18} aria-hidden="true" />
            ) : (
              <Eye size={18} aria-hidden="true" />
            )}
          </button>
        )}
      </span>
    </label>
  );
}
