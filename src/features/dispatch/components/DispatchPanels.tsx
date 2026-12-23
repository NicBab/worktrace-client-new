"use client";
import { useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
  AlertTriangle,
} from "lucide-react";
import { priorities, statuses } from "@/features/work-orders/work-orders.types";
import {
  type DispatchOrder,
  lanes,
  dateLabel,
  timeLabel,
  surface,
  control,
} from "../dispatch.types";
const tones: Record<string, string> = {
  normal: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  scheduled: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  high: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  urgent: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  emergency: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  dispatched: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  en_route: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  on_site: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  in_progress: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  completed: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  work_complete: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
};
export function DispatchBadge({
  value,
  dot = false,
}: {
  value: string;
  dot?: boolean;
}) {
  const tone =
    tones[value] ??
    (/waiting|pending|hold|paused/.test(value)
      ? "text-amber-400 bg-amber-500/10 border-amber-500/20"
      : "text-muted-foreground bg-muted/40 border-border");
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${tone}`}
    >
      {dot && <span className="size-1.5 shrink-0 rounded-full bg-current" />}
      {statuses[value as keyof typeof statuses] ??
        priorities[value as keyof typeof priorities] ??
        value}
    </span>
  );
}
type Props = { orders: DispatchOrder[]; onOpen: (w: DispatchOrder) => void };
export function DispatchCard({
  order: w,
  onOpen,
}: {
  order: DispatchOrder;
  onOpen: Props["onOpen"];
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(w)}
      className={`${surface} w-full space-y-2 p-3 text-left hover:border-primary/40`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-primary">
          {w.workOrderNumber || "—"}
        </span>
        <DispatchBadge value={w.priority} />
      </div>
      <p className="truncate text-sm font-medium">{w.title}</p>
      <p className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="size-3" />
        {dateLabel(w.scheduledStartAt)} {timeLabel(w.scheduledStartAt)}
      </p>
      <div className="flex items-center justify-between border-t border-border/50 pt-2">
        <DispatchBadge value={w.status} dot />
        <span className="size-2 rounded-full bg-primary" />
      </div>
    </button>
  );
}
export function DispatchList({ orders, onOpen }: Props) {
  return (
    <div className={`${surface} overflow-x-auto`}>
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border text-xs text-muted-foreground">
          <tr>
            {[
              "Schedule",
              "Work Order",
              "Priority",
              "Status",
              "Customer",
              "Crew",
              "Warnings",
            ].map((h) => (
              <th key={h} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map((w) => (
            <tr
              key={w.id}
              tabIndex={0}
              onClick={() => onOpen(w)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpen(w);
                }
              }}
              className="cursor-pointer border-b border-border/50 last:border-0 hover:bg-muted/30"
            >
              <td className="px-4 py-3 text-xs">
                {dateLabel(w.scheduledStartAt)}
                <div className="text-muted-foreground">
                  {timeLabel(w.scheduledStartAt)}
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="max-w-64 truncate font-medium">{w.title}</div>
                <div className="font-mono text-xs text-muted-foreground">
                  {w.workOrderNumber || "—"}
                </div>
              </td>
              <td className="px-4">
                <DispatchBadge value={w.priority} />
              </td>
              <td className="px-4">
                <DispatchBadge value={w.status} dot />
              </td>
              <td className="px-4 text-muted-foreground">
                {w.customerName || "—"}
              </td>
              <td className="px-4 text-xs">
                {w.assignedCrewName && (
                  <span className="mr-1 inline-block size-2 rounded-full bg-primary" />
                )}
                {w.assignedCrewName || "—"}
              </td>
              <td className="px-4 text-xs text-muted-foreground">
                {w.warnings ? (
                  <span className="flex items-center gap-1 text-amber-400">
                    <AlertTriangle className="size-3" />
                    {w.warnings}
                  </span>
                ) : (
                  "—"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!orders.length && (
        <p className="py-16 text-center text-sm text-muted-foreground">
          No work orders match your filters.
        </p>
      )}
    </div>
  );
}
export function DispatchKanban({ orders, onOpen }: Props) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {lanes.map((s) => {
        const items = orders.filter((w) => w.status === s);
        return (
          <section
            key={s}
            className="flex min-h-[220px] flex-col overflow-hidden rounded-lg border border-border"
          >
            <header className="flex items-center justify-between border-b border-border bg-card px-3 py-2">
              <DispatchBadge value={s} dot />
              <span className="text-xs text-muted-foreground">
                {items.length}
              </span>
            </header>
            <div className="flex-1 space-y-2 p-2">
              {items.map((w) => (
                <DispatchCard key={w.id} order={w} onOpen={onOpen} />
              ))}
              {!items.length && (
                <p className="py-5 text-center text-xs text-muted-foreground/60">
                  Drop here
                </p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
export function DispatchCalendar({ orders, onOpen }: Props) {
  const [day, setDay] = useState(() => new Date());
  const today = orders.filter(
    (w) =>
      w.scheduledStartAt &&
      new Date(w.scheduledStartAt).toDateString() === day.toDateString(),
  );
  const names = Array.from(
    new Set(
      today.flatMap((w) =>
        w.assignedMemberNames?.length
          ? w.assignedMemberNames
          : [w.assignedCrewName || "Unassigned"],
      ),
    ),
  );
  if (!names.length) names.push("Unassigned");
  const shift = (n: number) =>
    setDay((d) => {
      const next = new Date(d);
      next.setDate(next.getDate() + n);
      return next;
    });
  return (
    <section className={`${surface} overflow-hidden`}>
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button aria-label="Previous day" onClick={() => shift(-1)}>
            <ChevronLeft className="size-4" />
          </button>
          <span className="text-sm font-medium">
            {day.toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <button aria-label="Next day" onClick={() => shift(1)}>
            <ChevronRight className="size-4" />
          </button>
        </div>
        <button className={control} onClick={() => setDay(new Date())}>
          <Calendar className="size-4" />
          Today
        </button>
      </header>
      <div className="overflow-x-auto">
        <div className="flex min-w-[600px]">
          <div className="w-16 shrink-0 border-r border-border">
            <div className="h-8 border-b border-border" />
            {Array.from({ length: 12 }, (_, i) => i + 7).map((h) => (
              <div
                key={h}
                className="h-[60px] pr-2 text-right text-[10px] text-muted-foreground"
              >
                {h > 12 ? h - 12 : h}
                {h >= 12 ? "PM" : "AM"}
              </div>
            ))}
          </div>
          {names.map((name) => (
            <div
              key={name}
              className="min-w-0 flex-1 border-r border-border last:border-0"
            >
              <div className="h-8 border-b border-border px-2 py-1.5 text-xs">
                {name}
              </div>
              <div
                className="relative h-[720px]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(to bottom, transparent 0px, transparent 59px, rgba(148,163,184,.07) 59px, rgba(148,163,184,.07) 60px)",
                }}
              >
                {today
                  .filter((w) =>
                    (w.assignedMemberNames?.length
                      ? w.assignedMemberNames
                      : [w.assignedCrewName || "Unassigned"]
                    ).includes(name),
                  )
                  .map((w) => {
                    const d = new Date(w.scheduledStartAt);
                    const top = Math.min(
                      660,
                      Math.max(0, (d.getHours() - 7) * 60 + d.getMinutes()),
                    );
                    return (
                      <button
                        key={w.id}
                        onClick={() => onOpen(w)}
                        style={{ top }}
                        className="absolute inset-x-1 h-[58px] overflow-hidden rounded-md border border-primary/30 bg-primary/10 p-2 text-left text-xs"
                      >
                        <span className="block font-mono text-primary">
                          {w.workOrderNumber || "—"}
                        </span>
                        <span className="block truncate">{w.title}</span>
                        <span className="text-muted-foreground">
                          {timeLabel(w.scheduledStartAt)}
                        </span>
                      </button>
                    );
                  })}
                {!today.length && (
                  <p className="pt-12 text-center text-sm text-muted-foreground">
                    No work orders scheduled for this day.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function DispatchMap({
  orders,
  onOpen,
  preview = false,
}: Props & { preview?: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const points = orders.filter(
    (w) => typeof w.latitude === "number" && typeof w.longitude === "number",
  );
  const current = points.find((w) => w.id === selected);
  const lats = points.map((w) => w.latitude!),
    lngs = points.map((w) => w.longitude!);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className={`${surface} overflow-hidden lg:col-span-2`}>
        <header className="flex items-center justify-between border-b border-border px-4 py-3 text-sm">
          <span>Dispatch Map</span>
          <span className="flex items-center gap-1 rounded-full border border-border px-2 py-1 text-[10px] text-muted-foreground">
            <Info className="size-3" />
            {preview
              ? "Illustrative sample coordinates"
              : "Site-location mode (no live GPS)"}
          </span>
        </header>
        <div
          className="relative aspect-[4/3] bg-muted/20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,.06) 1px, transparent 1px),linear-gradient(90deg,rgba(148,163,184,.06) 1px,transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        >
          {points.map((w) => (
            <button
              key={w.id}
              aria-label={w.title}
              onClick={() => setSelected(w.id)}
              style={{
                left: `${Math.max(...lngs) === Math.min(...lngs) ? 50 : 10 + (80 * (w.longitude! - Math.min(...lngs))) / (Math.max(...lngs) - Math.min(...lngs))}%`,
                top: `${Math.max(...lats) === Math.min(...lats) ? 50 : 90 - (80 * (w.latitude! - Math.min(...lats))) / (Math.max(...lats) - Math.min(...lats))}%`,
              }}
              className={`absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white ${w.priority === "emergency" ? "bg-rose-500" : ["high", "urgent"].includes(w.priority) ? "bg-orange-500" : "bg-primary"}`}
            >
              <MapPin className="size-4" />
            </button>
          ))}
          {!points.length && (
            <p className="absolute inset-x-0 top-1/2 text-center text-xs text-muted-foreground">
              Map provider and site coordinates not connected.
            </p>
          )}
          <div className="absolute bottom-3 left-3 space-y-1 rounded-lg border border-border bg-background p-2 text-[10px]">
            <p className="text-muted-foreground">Priority</p>
            {[
              ["Emergency", "bg-rose-500"],
              ["High", "bg-orange-500"],
              ["Normal/Low", "bg-primary"],
            ].map(([l, c]) => (
              <p key={l}>
                <span
                  className={`mr-1 inline-block size-2 rounded-full ${c}`}
                />
                {l}
              </p>
            ))}
          </div>
        </div>
      </section>
      <aside className={`${surface} p-4`}>
        {current ? (
          <DispatchCard order={current} onOpen={onOpen} />
        ) : (
          <div className="space-y-3 py-8 text-center text-sm text-muted-foreground">
            <MapPin className="mx-auto size-7 opacity-50" />
            <p>Select a marker to view work order details.</p>
          </div>
        )}
        <p className="border-b border-border pb-3 text-xs leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Privacy note:</strong> GPS
          tracking is not active. Live technician location requires user
          permission, organizational enablement, and a real mobile location
          source (future sprint).
        </p>
      </aside>
    </div>
  );
}
