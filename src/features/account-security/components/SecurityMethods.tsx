import { KeyRound, LogOut } from "lucide-react";
import { Panel, outline } from "@/components/ui/ReportEditorUI";
import type { SecurityOverview } from "@/features/account-security/security.api";
import type { SecurityAction } from "@/features/account-security/account-security.types";

export function SecurityMethods({
  data,
  busy,
  resetting,
  signingOut,
  onChoose,
  onReset,
  onSignOut,
}: {
  data: SecurityOverview;
  busy: boolean;
  resetting: boolean;
  signingOut: boolean;
  onChoose: (action: SecurityAction) => void;
  onReset: () => void;
  onSignOut: () => void;
}) {
  return (
    <Panel
      title="Password & Session"
      subtitle="Reset your password or sign out of this device"
    >
      <div className="divide-y divide-border px-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-medium">Sign-in methods</p>
            <p className="break-words text-xs text-muted-foreground">
              {data.email}
            </p>
            <p className="text-xs text-muted-foreground">
              Password: {data.hasPassword ? "Configured" : "Not configured"} ·{" "}
              {data.providers.join(", ") || "No connected providers"}
            </p>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              onChoose({
                path: "/password",
                label: data.hasPassword ? "Change password" : "Set password",
              })
            }
            className={outline + " shrink-0 text-xs"}
          >
            {data.hasPassword ? "Change password" : "Set password"}
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="min-w-0">
            <p className="text-sm font-medium">Password</p>
            <p className="break-words text-xs text-muted-foreground">
              Reset link is emailed to {data.email}
            </p>
          </div>
          <button
            type="button"
            disabled={resetting || busy || !data.email}
            onClick={onReset}
            className={outline + " shrink-0 text-xs"}
          >
            <KeyRound className="size-4" />
            {resetting ? "Sending…" : "Send reset link"}
          </button>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="text-sm font-medium">Session</p>
            <p className="text-xs text-muted-foreground">
              Sign out of this browser
            </p>
          </div>
          <button
            type="button"
            disabled={signingOut || busy}
            onClick={onSignOut}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-50 wt-focus-ring"
          >
            <LogOut className="size-4" />
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      </div>
    </Panel>
  );
}
