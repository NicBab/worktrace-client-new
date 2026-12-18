"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { FormDialog } from "@/components/ui/FormDialog";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";
import { outline } from "@/components/ui/ReportEditorUI";
import type {
  SecurityAction,
  SecurityConfirmation,
} from "@/features/account-security/account-security.types";

function PasswordField({
  label,
  value,
  onChange,
  autoComplete,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
  disabled: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <label className="block space-y-1.5 text-xs">
      <span>{label}</span>
      <span className="relative block">
        <input
          className={compactField + " w-full min-w-0 pr-10"}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          required
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
        <button
          type="button"
          className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
          onClick={() => setVisible((previous) => !previous)}
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </span>
    </label>
  );
}
export function SecurityActionDialog({
  action,
  hasPassword,
  busy,
  error,
  onClose,
  onConfirm,
}: {
  action: SecurityAction;
  hasPassword: boolean;
  busy: boolean;
  error: string;
  onClose: () => void;
  onConfirm: (values: SecurityConfirmation) => void;
}) {
  const [values, setValues] = useState<SecurityConfirmation>({
    code: "",
    password: "",
    confirmPassword: "",
    currentPassword: "",
  });
  function set(key: keyof SecurityConfirmation, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }
  return (
    <FormDialog
      title={action.label}
      description="Confirm this account security action."
      className="max-w-md"
      onClose={onClose}
    >
      <form
        className="mt-4 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) onConfirm(values);
        }}
      >
        {action.path === "/password" && (
          <>
            {hasPassword && (
              <PasswordField
                label="Current password"
                value={values.currentPassword}
                onChange={(value) => set("currentPassword", value)}
                autoComplete="current-password"
                disabled={busy}
              />
            )}
            <PasswordField
              label="New password"
              value={values.password}
              onChange={(value) => set("password", value)}
              autoComplete="new-password"
              disabled={busy}
            />
            <PasswordField
              label="Confirm password"
              value={values.confirmPassword}
              onChange={(value) => set("confirmPassword", value)}
              autoComplete="new-password"
              disabled={busy}
            />
          </>
        )}
        <label className="block space-y-1.5 text-xs">
          <span>Fresh authenticator code</span>
          <input
            className={compactField + " w-full min-w-0"}
            required
            inputMode="numeric"
            pattern="[0-9]{6}"
            maxLength={6}
            autoComplete="one-time-code"
            value={values.code}
            disabled={busy}
            onChange={(event) => set("code", event.target.value)}
          />
        </label>
        <p className="text-xs text-muted-foreground">
          Each authenticator code can only be used once. If you recently signed
          in or completed another security action, wait for a fresh code before
          continuing.
        </p>
        {error && (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className={outline + " text-xs"}
            disabled={busy}
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" disabled={busy} className="text-xs">
            {busy ? "Working…" : "Confirm"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
