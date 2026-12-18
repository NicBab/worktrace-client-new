export function ReportStatus({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const color =
    /signed|approved|accepted|completed/.test(normalized) &&
    !/pending|awaiting|not |unapproved|unsigned/.test(normalized)
      ? "border-success/20 bg-success/10 text-success"
      : /reject|decline|high|critical/.test(normalized)
        ? "border-destructive/20 bg-destructive/10 text-destructive"
        : /pending|awaiting|review/.test(normalized)
          ? "border-warning/20 bg-warning/10 text-warning"
          : "border-border bg-muted text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium ${color}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}
