"use client";

import { Palette } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useAppearance } from "@/hooks/useTheme";
import { setAppearance } from "@/lib/appearance";
import { AppearanceChoicePanels } from "./AppearanceChoicePanels";
import { AppearancePreview } from "./AppearancePreview";

export function AppearanceView() {
  const preferences = useAppearance();
  return (
    <section className="max-w-4xl space-y-6">
      <PageHeader
        title="Appearance"
        breadcrumbs={["Administration", "Appearance"]}
        icon={<Palette className="size-4" />}
        description="Customize the look and feel of your workspace. Changes apply immediately and persist across sessions."
      />
      <AppearanceChoicePanels value={preferences} onChange={setAppearance} />
      <AppearancePreview />
    </section>
  );
}
