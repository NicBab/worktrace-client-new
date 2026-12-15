"use client";
import { clientEnv } from "@/config/env";
export function GoogleLoginButton({ disabled = false, onClick, label = "Continue with Google" }: { disabled?: boolean; onClick?: () => void; label?: string }) {
  return (
    <button type="button" disabled={disabled} onClick={onClick ?? (() => window.location.assign(`${clientEnv.apiUrl}/auth/google/mfa/start?portal=auto`))} className="flex h-12 w-full items-center justify-center gap-3 rounded-lg border border-border bg-background text-sm font-medium hover:bg-accent disabled:opacity-50 wt-focus-ring">
      <svg aria-hidden="true" viewBox="0 0 48 48" className="size-5">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5h6.7c3.9-3.6 6-8.8 6-14.9Z"/>
        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5a12.3 12.3 0 0 1-18.3-6.5H5.6v5.2A20 20 0 0 0 24 44Z"/>
        <path fill="#FBBC05" d="M12.5 27.6a12 12 0 0 1 0-7.2v-5.2H5.6a20 20 0 0 0 0 17.6l6.9-5.2Z"/>
        <path fill="#EA4335" d="M24 12c3 0 5.6 1 7.7 3l5.8-5.8A19.2 19.2 0 0 0 24 4 20 20 0 0 0 5.6 15.2l6.9 5.2A12 12 0 0 1 24 12Z"/>
      </svg>
      {label}
    </button>
  );
}
