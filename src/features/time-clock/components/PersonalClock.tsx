"use client";
import { useEffect, useState } from "react";
import { Clock, LogIn, LogOut, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
type Entry = {
  start: number;
  end: number | null;
};
const day = (n: number) =>
  new Date(n).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
const time = (n: number) =>
  new Date(n).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
function duration(ms: number) {
  const minutes = Math.max(0, Math.floor(ms / 60000));
  return `${Math.floor(minutes / 60)}h ${String(minutes % 60).padStart(2, "0")}m`;
}
export function PersonalClock() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [now, setNow] = useState(Date.now);
  const active = entries.some((e) => e.end === null);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const total = entries.reduce(
    (sum, e) =>
      sum + Math.max(0, (e.end ?? now) - Math.max(e.start, midnight.getTime())),
    0,
  );
  function toggle() {
    const stamp = Date.now();
    setNow(stamp);
    setEntries((old) =>
      old.some((e) => e.end === null)
        ? old.map((e) => (e.end === null ? { ...e, end: stamp } : e))
        : [{ start: stamp, end: null }, ...old],
    );
  }
  return (
    <section className="wt-surface overflow-hidden">
      <header
        className="flex flex-wrap items-center justify-between border-b border-border p-4"
        style={{ gap: 12 }}
      >
        <div>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span
              className={`size-2 rounded-full ${active ? "bg-emerald-500" : "bg-muted-foreground/50"}`}
            />
            {active ? "Clocked in" : "Not clocked in"}
          </div>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="size-3.5" />
            {duration(total)} today · personal clock, not sent to payroll
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
            onClick={() => {
              if (
                window.confirm("Reset personal clock history for this session?")
              )
                setEntries([]);
            }}
          >
            <RotateCcw className="size-4" />
            Reset
          </button>
          <Button className="gap-2 text-sm" onClick={toggle}>
            {active ? (
              <LogOut className="size-4" />
            ) : (
              <LogIn className="size-4" />
            )}
            {active ? "Clock out" : "Clock in"}
          </Button>
        </div>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm" style={{ minWidth: 420 }}>
          <thead className="text-muted-foreground">
            <tr>
              {["Date", "Clock in", "Clock out", "Hours"].map((label, i) => (
                <th
                  key={label}
                  className={`px-4 py-2 font-normal ${i === 3 ? "text-right" : ""}`}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.start} className="border-t border-border">
                <td className="px-4 py-3">
                  {day(e.start)}{" "}
                  {day(e.start) === day(now) && (
                    <span className="rounded bg-primary/10 px-1 text-xs text-primary">
                      Today
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">{time(e.start)}</td>
                <td className="px-4 py-3">
                  {e.end === null ? "—" : time(e.end)}
                </td>
                <td className="px-4 py-3 text-right">
                  {duration((e.end ?? now) - e.start)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="px-4 py-2 text-xs text-muted-foreground">
        Session only · history is not saved after leaving this page.
      </p>
    </section>
  );
}
