import { Panel, outline } from "@/components/ui/ReportEditorUI";
import type { SecurityOverview } from "@/features/account-security/security.api";
import type { SecurityAction } from "@/features/account-security/account-security.types";
export function SecurityAuthenticator({
  data,
  busy,
  onChoose,
}: {
  data: SecurityOverview;
  busy: boolean;
  onChoose: (action: SecurityAction) => void;
}) {
  return (
    <Panel title="Two-factor authentication">
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm">
            {data.authenticatorEnabled ? "Enabled" : "Not enabled"} ·{" "}
            {data.recoveryCodesRemaining} backup codes remaining
          </p>
          <button
            type="button"
            className={outline + " text-xs"}
            disabled={busy}
            onClick={() =>
              onChoose({
                path: "/recovery-codes",
                label: "Generate replacement recovery codes",
              })
            }
          >
            Regenerate recovery codes
          </button>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          To replace your authenticator, sign out everywhere, sign in again and
          select “Can&apos;t access your authenticator? / Replace
          authenticator”.
        </p>
      </div>
    </Panel>
  );
}
