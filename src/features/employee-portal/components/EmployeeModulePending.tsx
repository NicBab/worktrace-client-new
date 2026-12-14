export function EmployeeModulePending({ title }: { title: string }) {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="wt-surface p-6 text-sm text-muted-foreground">
        This business module is not connected yet. No records or actions are
        available.
      </div>
    </section>
  );
}
