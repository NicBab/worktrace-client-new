export function SafetyBadge({ value }: { value: string }) {
  const tone = /approved|^low$/i.test(value)
    ? "bg-emerald-500/10 text-emerald-400"
    : /critical|rejected/i.test(value)
      ? "bg-red-500/10 text-red-400"
      : /high/i.test(value)
        ? "bg-orange-500/10 text-orange-400"
        : /awaiting|pending|moderate/i.test(value)
          ? "bg-amber-500/10 text-amber-400"
          : /progress/i.test(value)
            ? "bg-sky-500/10 text-sky-400"
            : "bg-muted text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs ${tone}`}
    >
      <span aria-hidden="true">•</span>
      {value}
    </span>
  );
}
