export const accentOptions = [
  { key: "blue", label: "Blue", color: "hsl(217 91% 60%)" },
  { key: "indigo", label: "Indigo", color: "hsl(243 75% 59%)" },
  { key: "emerald", label: "Emerald", color: "hsl(160 84% 39%)" },
  { key: "orange", label: "Orange", color: "hsl(25 95% 53%)" },
  { key: "crimson", label: "Crimson", color: "hsl(348 83% 47%)" },
  { key: "purple", label: "Purple", color: "hsl(262 83% 66%)" },
  { key: "graphite", label: "Graphite", color: "hsl(215 16% 55%)" },
  { key: "teal", label: "Teal", color: "hsl(173 80% 40%)" },
] as const;
export const themeOptions = ["light", "dark", "system"] as const;
export const densityOptions = ["comfortable", "default", "compact"] as const;
export const sidebarOptions = ["expanded", "compact", "collapsed"] as const;
export interface AppearancePreferences {
  theme: (typeof themeOptions)[number];
  accent: (typeof accentOptions)[number]["key"];
  density: (typeof densityOptions)[number];
  sidebar: (typeof sidebarOptions)[number];
}
export const DEFAULT_APPEARANCE: AppearancePreferences = {
  theme: "dark",
  accent: "indigo",
  density: "default",
  sidebar: "expanded",
};
export const APPEARANCE_STORAGE_KEY = "worktrace.appearance";

export function parseAppearance(value: unknown): AppearancePreferences {
  if (!value || typeof value !== "object") return DEFAULT_APPEARANCE;
  const theme =
    "theme" in value
      ? themeOptions.find((option) => option === value.theme)
      : undefined;
  const accent =
    "accent" in value
      ? accentOptions.find((option) => option.key === value.accent)?.key
      : undefined;
  const density =
    "density" in value
      ? densityOptions.find((option) => option === value.density)
      : undefined;
  const sidebar =
    "sidebar" in value
      ? sidebarOptions.find((option) => option === value.sidebar)
      : undefined;
  return {
    theme: theme ?? DEFAULT_APPEARANCE.theme,
    accent: accent ?? DEFAULT_APPEARANCE.accent,
    density: density ?? DEFAULT_APPEARANCE.density,
    sidebar: sidebar ?? DEFAULT_APPEARANCE.sidebar,
  };
}
export function readDeviceAppearance(): AppearancePreferences {
  try {
    return parseAppearance(
      JSON.parse(window.localStorage.getItem(APPEARANCE_STORAGE_KEY) ?? "null"),
    );
  } catch {
    return DEFAULT_APPEARANCE;
  }
}
export function readAppliedAppearance(): AppearancePreferences {
  const root = document.documentElement;
  return parseAppearance({
    theme:
      root.dataset.theme ??
      (root.classList.contains("theme-light") ? "light" : "dark"),
    accent: root.dataset.accent,
    density: root.dataset.density,
    sidebar: root.dataset.sidebar,
  });
}
export function applyAppearance(preferences: AppearancePreferences) {
  const root = document.documentElement;
  root.dataset.theme = preferences.theme;
  root.dataset.accent = preferences.accent;
  root.dataset.density = preferences.density;
  root.dataset.sidebar = preferences.sidebar;
  root.classList.toggle(
    "theme-light",
    preferences.theme === "light" ||
      (preferences.theme === "system" &&
        window.matchMedia("(prefers-color-scheme: light)").matches),
  );
}
export function setAppearance(changes: Partial<AppearancePreferences>) {
  const preferences = { ...readAppliedAppearance(), ...changes };
  applyAppearance(preferences);
  try {
    window.localStorage.setItem(
      APPEARANCE_STORAGE_KEY,
      JSON.stringify(preferences),
    );
  } catch {
    /* Preferences still apply for this page when device storage is unavailable. */
  }
}
