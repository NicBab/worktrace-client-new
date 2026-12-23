import { Check, Maximize, Monitor, Moon, PanelLeft, Sun } from "lucide-react";
import type { CSSProperties } from "react";
import { Panel } from "@/components/ui/ReportEditorUI";
import { accentOptions, type AppearancePreferences } from "@/lib/appearance";

const modes = [
  { key: "light", label: "Light", icon: Sun },
  { key: "dark", label: "Dark", icon: Moon },
  { key: "system", label: "System", icon: Monitor },
] as const;
const densities = [
  { key: "comfortable", label: "Comfortable", description: "Larger spacing" },
  { key: "default", label: "Default", description: "Balanced" },
  { key: "compact", label: "Compact", description: "Dense layout" },
] as const;
const sidebars = [
  {
    key: "expanded",
    label: "Expanded",
    description: "Full labels",
    icon: Maximize,
  },
  {
    key: "compact",
    label: "Compact",
    description: "Icons + short labels",
    icon: PanelLeft,
  },
  {
    key: "collapsed",
    label: "Collapsed",
    description: "Icons only",
    icon: PanelLeft,
  },
] as const;

function choiceClass(selected: boolean) {
  return `rounded-lg border transition-colors wt-focus-ring ${selected ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-muted/40"}`;
}

export function AppearanceChoicePanels({
  value,
  onChange,
}: {
  value: AppearancePreferences;
  onChange: (patch: Partial<AppearancePreferences>) => void;
}) {
  return (
    <>
      <Panel
        title="Appearance Mode"
        subtitle="Choose light, dark, or follow system preference"
      >
        <div
          role="group"
          aria-label="Appearance Mode"
          className="grid grid-cols-3 gap-3 p-4"
        >
          {modes.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={value.theme === key}
              className={
                choiceClass(value.theme === key) +
                " flex flex-col items-center gap-2 px-2 py-4"
              }
              onClick={() => onChange({ theme: key })}
            >
              <Icon className="size-5" aria-hidden="true" />
              <span className="text-sm font-medium">{label}</span>
              <Check
                className={`size-3.5 ${value.theme === key ? "" : "invisible"}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </Panel>
      <Panel
        title="Accent Color"
        subtitle="Primary color used for buttons, links, selected navigation, focus rings, and charts"
      >
        <div
          role="group"
          aria-label="Accent Color"
          className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4"
        >
          {accentOptions.map(({ key, label, color }) => (
            <button
              key={key}
              type="button"
              aria-pressed={value.accent === key}
              className={
                choiceClass(value.accent === key) +
                " flex min-w-0 items-center gap-2 p-2.5 text-left text-sm font-medium"
              }
              onClick={() => onChange({ accent: key })}
            >
              <span
                className="size-5 shrink-0 rounded-full ring-2 ring-offset-2 ring-offset-background"
                style={
                  {
                    backgroundColor: color,
                    "--tw-ring-color": color,
                  } as CSSProperties
                }
                aria-hidden="true"
              />
              <span className="flex-1">
                {key === "blue" ? "WorkTrace Blue" : label}
              </span>
              {value.accent === key && (
                <Check className="size-3.5 shrink-0" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      </Panel>
      <Panel
        title="Interface Density"
        subtitle="Control the spacing and compactness of the interface"
      >
        <div
          role="group"
          aria-label="Interface Density"
          className="grid gap-3 p-4 sm:grid-cols-3"
        >
          {densities.map(({ key, label, description }) => (
            <button
              key={key}
              type="button"
              aria-pressed={value.density === key}
              className={
                choiceClass(value.density === key) +
                " flex flex-col gap-1 p-3 text-left"
              }
              onClick={() => onChange({ density: key })}
            >
              <span className="text-sm font-medium">{label}</span>
              <span className="text-xs text-muted-foreground">
                {description}
              </span>
              <Check
                className={`size-3.5 self-end ${value.density === key ? "" : "invisible"}`}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </Panel>
      <Panel
        title="Sidebar Mode"
        subtitle="Control how the navigation sidebar is displayed"
      >
        <div
          role="group"
          aria-label="Sidebar Mode"
          className="grid gap-3 p-4 sm:grid-cols-3"
        >
          {sidebars.map(({ key, label, description, icon: Icon }) => (
            <button
              key={key}
              type="button"
              aria-pressed={value.sidebar === key}
              className={
                choiceClass(value.sidebar === key) +
                " flex flex-col items-center gap-2 p-4 text-center"
              }
              onClick={() => onChange({ sidebar: key })}
            >
              <Icon className="size-5" aria-hidden="true" />
              <span className="text-sm font-medium">{label}</span>
              <span className="text-xs text-muted-foreground">
                {description}
              </span>
            </button>
          ))}
        </div>
      </Panel>
    </>
  );
}
