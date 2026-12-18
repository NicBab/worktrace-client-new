"use client";
import { useEffect } from "react";
import {
  APPEARANCE_STORAGE_KEY,
  applyAppearance,
  readAppliedAppearance,
  readDeviceAppearance,
} from "@/lib/appearance";
export function AppearanceInitializer() {
  useEffect(() => {
    applyAppearance(readDeviceAppearance());
    const media = window.matchMedia("(prefers-color-scheme: light)");
    function onSystemChange() {
      const preferences = readAppliedAppearance();
      if (preferences.theme === "system") applyAppearance(preferences);
    }
    function onStorage(event: StorageEvent) {
      if (event.key === APPEARANCE_STORAGE_KEY || event.key === null)
        applyAppearance(readDeviceAppearance());
    }
    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  return null;
}
