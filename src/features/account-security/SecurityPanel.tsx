"use client";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { outline } from "@/components/ui/ReportEditorUI";
import { useAccountSecurity } from "@/features/account-security/hooks/useAccountSecurity";
import { SecurityMethods } from "@/features/account-security/components/SecurityMethods";
import { SecurityAuthenticator } from "@/features/account-security/components/SecurityAuthenticator";
import { SecurityDevices } from "@/features/account-security/components/SecurityDevices";
import { SecurityActionDialog } from "@/features/account-security/components/SecurityActionDialog";

export function SecurityPanel() {
  const security = useAccountSecurity();
  const { data, error, notice, busy, action, actionError, codes } = security;
  return (
    <div className="space-y-4">
      {error && (
        <div
          role="alert"
          className="wt-surface flex flex-wrap items-center gap-3 p-3 text-sm text-destructive"
        >
          <span className="flex-1">{error}</span>
          {!data && (
            <button
              type="button"
              className={outline + " text-xs"}
              onClick={() => void security.reload()}
            >
              Retry
            </button>
          )}
        </div>
      )}
      {notice && (
        <p
          role="status"
          className="wt-surface p-3 text-xs text-muted-foreground"
        >
          {notice}
        </p>
      )}
      {!data && !error && (
        <p role="status" className="text-sm text-muted-foreground">
          Loading account security…
        </p>
      )}
      {data && (
        <>
          <SecurityMethods
            data={data}
            busy={busy}
            resetting={security.resetting}
            signingOut={security.signingOut}
            onChoose={security.choose}
            onReset={() => void security.sendResetLink()}
            onSignOut={() => void security.signOut()}
          />
          <SecurityAuthenticator
            data={data}
            busy={busy}
            onChoose={security.choose}
          />
          <SecurityDevices data={data} busy={busy} onChoose={security.choose} />
        </>
      )}
      {action && (
        <SecurityActionDialog
          key={action.path + ":" + (action.id ?? "")}
          action={action}
          hasPassword={!!data?.hasPassword}
          busy={busy}
          error={actionError}
          onClose={security.cancel}
          onConfirm={(values) => void security.confirm(values)}
        />
      )}
      {codes && (
        <FormDialog
          title="New recovery codes"
          description="Store these codes securely. They are shown here only."
          className="max-w-md"
          onClose={security.dismissCodes}
        >
          <pre className="mt-4 whitespace-pre-wrap break-all rounded-lg border border-border bg-card p-3 font-mono text-sm">
            {codes.join("\n")}
          </pre>
          <div className="mt-4 flex justify-end">
            <Button className="text-xs" onClick={security.dismissCodes}>
              Dismiss
            </Button>
          </div>
        </FormDialog>
      )}
    </div>
  );
}
