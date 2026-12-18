"use client";
import { Check, Monitor, Moon, Sun } from "lucide-react";
import { Panel } from "@/components/ui/ReportEditorUI";
import { accentOptions, densityOptions, setAppearance } from "@/lib/appearance";
import { useAppearance } from "@/hooks/useTheme";

const themeButtons = [
  { key: "light", label: "Light", icon: Sun },
  { key: "dark", label: "Dark", icon: Moon },
  { key: "system", label: "System", icon: Monitor },
] as const;
const choiceClass = (selected: boolean) =>
  `inline-flex min-w-0 items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-xs font-medium wt-focus-ring ${selected ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-accent"}`;
export function AppearanceSettings() {
  const preferences = useAppearance();
  return (
    <Panel
      title="Appearance"
      subtitle="Theme, accent color and density apply immediately and are saved on this device"
    >
      <div className="space-y-4 p-4">
        <fieldset className="space-y-2">
          <legend className="text-xs text-muted-foreground">Theme</legend>
          <div className="grid grid-cols-3 gap-2">
            {themeButtons.map(({ key, label, icon: Icon }) => (
              <button
                type="button"
                key={key}
                aria-label={label}
                aria-pressed={preferences.theme === key}
                onClick={() => setAppearance({ theme: key })}
                className={choiceClass(preferences.theme === key)}
              >
                <Icon className="size-3.5 shrink-0" />
                {label}
                {preferences.theme === key && (
                  <Check className="size-3 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="text-xs text-muted-foreground">
            Accent color
          </legend>
          <div className="flex flex-wrap gap-1.5">
            {accentOptions.map(({ key, label, color }) => (
              <button
                type="button"
                key={key}
                aria-label={label}
                title={label}
                aria-pressed={preferences.accent === key}
                onClick={() => setAppearance({ accent: key })}
                style={{ backgroundColor: color }}
                className={`grid size-9 shrink-0 place-items-center rounded-full border-2 text-white wt-focus-ring ${preferences.accent === key ? "border-primary ring-1 ring-primary" : "border-border"}`}
              >
                {preferences.accent === key && <Check className="size-4" />}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="space-y-2">
          <legend className="text-xs text-muted-foreground">Density</legend>
          <div className="grid grid-cols-3 gap-2">
            {densityOptions.map((key) => (
              <button
                type="button"
                key={key}
                aria-label={key.charAt(0).toUpperCase() + key.slice(1)}
                aria-pressed={preferences.density === key}
                onClick={() => setAppearance({ density: key })}
                className={
                  choiceClass(preferences.density === key) + " capitalize"
                }
              >
                {key}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </Panel>
  );
}
