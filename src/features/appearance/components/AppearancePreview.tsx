import { Panel } from "@/components/ui/ReportEditorUI";

export function AppearancePreview() {
  return (
    <Panel
      title="Live Preview"
      subtitle="This card uses primary color — change the accent to see it update"
    >
      <div className="space-y-3 p-4">
        <div
          className="flex flex-wrap items-center gap-3 text-sm font-medium"
          aria-label="Appearance samples"
        >
          <span className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">
            Primary Button
          </span>
          <span className="rounded-lg border border-border px-4 py-2">
            Outline Button
          </span>
          <span className="px-4 py-2">Ghost Button</span>
          <span className="text-primary">Sample Link</span>
          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs text-primary">
            Selected Badge
          </span>
          <span className="rounded-md border border-primary/40 px-2 py-0.5 text-xs text-primary">
            Focus Ring
          </span>
        </div>
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-2 w-16 rounded-full bg-primary" />
          <span className="h-2 w-10 rounded-full bg-primary/60" />
          <span className="h-2 w-6 rounded-full bg-primary/30" />
        </div>
      </div>
    </Panel>
  );
}
