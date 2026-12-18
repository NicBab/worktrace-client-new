import { Panel, outline } from "@/components/ui/ReportEditorUI";
import type { SecurityOverview } from "@/features/account-security/security.api";
import type { SecurityAction } from "@/features/account-security/account-security.types";
export function SecurityDevices({
  data,
  busy,
  onChoose,
}: {
  data: SecurityOverview;
  busy: boolean;
  onChoose: (action: SecurityAction) => void;
}) {
  return (
    <>
      <Panel title="Trusted devices">
        <div className="divide-y divide-border px-4">
          {!data.devices.length && (
            <p className="py-4 text-sm text-muted-foreground">
              No trusted devices.
            </p>
          )}
          {data.devices.map((device) => (
            <div
              key={device.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <div>
                <p className="text-sm">{device.scope}</p>
                <p className="text-xs text-muted-foreground">
                  Expires {new Date(device.expiresAt).toLocaleDateString()}
                </p>
              </div>
              <button
                type="button"
                className={outline + " text-xs"}
                disabled={busy}
                onClick={() =>
                  onChoose({
                    path: "/devices/revoke",
                    label: "Revoke trusted device",
                    id: device.id,
                  })
                }
              >
                Revoke
              </button>
            </div>
          ))}
        </div>
      </Panel>
      <Panel title="Active sessions">
        <div className="divide-y divide-border px-4">
          {!data.sessions.length && (
            <p className="py-4 text-sm text-muted-foreground">
              No active sessions.
            </p>
          )}
          {data.sessions.map((session) => (
            <div
              key={session.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3"
            >
              <p className="break-words text-sm">
                {session.deviceName || session.scope}
                {session.id === data.currentSessionId ? " (current)" : ""}
              </p>
              <button
                type="button"
                className={outline + " text-xs"}
                disabled={busy}
                onClick={() =>
                  onChoose({
                    path: "/sessions/revoke",
                    label: "Revoke session",
                    id: session.id,
                  })
                }
              >
                Revoke
              </button>
            </div>
          ))}
          <div className="py-3">
            <button
              type="button"
              className={outline + " text-xs"}
              disabled={busy}
              onClick={() =>
                onChoose({
                  path: "/sessions/revoke-all",
                  label: "Sign out everywhere",
                })
              }
            >
              Sign out everywhere
            </button>
          </div>
        </div>
      </Panel>
    </>
  );
}
