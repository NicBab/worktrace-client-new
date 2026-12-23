import { Switch } from "@/components/ui/Switch";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { NotificationSettings } from "../company-settings.types";

const channels = [
  {
    key: "email",
    label: "Email notifications",
    description: "Send operational alerts and summaries via email.",
  },
  {
    key: "sms",
    label: "SMS notifications",
    description: "Available on the Pro plan and above.",
  },
  {
    key: "push",
    label: "Push notifications",
    description: "Available on the Pro plan and above.",
  },
  {
    key: "slack",
    label: "Slack integration",
    description: "Connect via the Integrations page.",
  },
  {
    key: "teams",
    label: "Microsoft Teams",
    description: "Connect via the Integrations page.",
  },
] as const;

export function NotificationSettingsPanel({
  value,
  onChange,
}: {
  value: NotificationSettings;
  onChange: (value: NotificationSettings) => void;
}) {
  return (
    <SectionCard title="Notifications">
      <div className="space-y-3 p-4">
        {channels.map(({ key, label, description }) => (
          <div
            key={key}
            className={`flex items-center justify-between gap-3 ${key !== "email" ? "opacity-60" : ""}`}
          >
            <div className="min-w-0">
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
            <Switch
              aria-label={label}
              checked={key === "email" && value.email}
              disabled={key !== "email"}
              onCheckedChange={(checked) => {
                if (key === "email") onChange({ email: checked });
              }}
            />
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
