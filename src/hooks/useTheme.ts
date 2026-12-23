"use client";
import { useSyncExternalStore } from "react";
import {
  DEFAULT_APPEARANCE,
  parseAppearance,
  readAppliedAppearance,
} from "@/lib/appearance";
function subscribeToTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [
      "class",
      "data-theme",
      "data-accent",
      "data-density",
      "data-sidebar",
    ],
  });
  return () => observer.disconnect();
}
function getThemeSnapshot(): boolean {
  return document.documentElement.classList.contains("theme-light");
}
function getServerThemeSnapshot(): boolean {
  return false;
}
export function useTheme() {
  return useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
}
function getAppearanceSnapshot() {
  return JSON.stringify(readAppliedAppearance());
}
function getServerAppearanceSnapshot() {
  return JSON.stringify(DEFAULT_APPEARANCE);
}
export function useAppearance() {
  const snapshot = useSyncExternalStore(
    subscribeToTheme,
    getAppearanceSnapshot,
    getServerAppearanceSnapshot,
  );
  return parseAppearance(JSON.parse(snapshot));
}
