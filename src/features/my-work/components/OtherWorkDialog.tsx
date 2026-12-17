"use client";
import { useEffect, useRef } from "react";
import { Hammer, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
const field =
  "w-full min-w-0 rounded-lg border border-border bg-background px-3 py-2 text-sm";
export function OtherWorkDialog({
  onClose,
  locations,
}: {
  onClose: () => void;
  locations: {
    id: string;
    name: string;
  }[];
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="m-auto rounded-xl border border-border bg-background p-5 text-foreground backdrop:bg-black/80"
      style={{
        width: "min(480px, calc(100% - 24px))",
        maxHeight: "calc(100dvh - 24px)",
        overflowY: "auto",
      }}
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <Hammer className="size-4" />
            Add other work
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Log work that is not tied to a work order or project.
          </p>
        </div>
        <button type="button" aria-label="Close" onClick={onClose}>
          <X className="size-4" />
        </button>
      </header>
      <form
        className="mt-5"
        style={{ display: "grid", gap: 18 }}
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="grid gap-2 text-sm">
          Work description *
          <input
            required
            className={field}
            placeholder="Shop cleanup, forklift training..."
          />
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 12 }}>
          <label className="grid gap-2 text-sm">
            Category
            <select className={field}>
              {["Shop / yard", "Training", "Travel", "Other"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-2 text-sm">
            Date
            <input
              type="date"
              className={field}
              defaultValue={new Date().toLocaleDateString("en-CA")}
            />
          </label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 12 }}>
          <label className="grid gap-2 text-sm">
            Hours
            <input
              type="number"
              min="0"
              max="24"
              step="0.25"
              defaultValue="8"
              className={field}
            />
          </label>
          <label className="grid gap-2 text-sm">
            Customer
            <select className={field} disabled>
              <option>No customer</option>
            </select>
          </label>
        </div>
        <label className="grid gap-2 text-sm">
          Location
          <select className={field}>
            <option value="">No location</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm">
          Notes
          <textarea rows={3} className={field} />
        </label>
        <p className="text-xs text-muted-foreground">
          Saving is unavailable until the Other Work API is connected.
        </p>
        <footer className="flex justify-end gap-2">
          <button
            type="button"
            className="rounded-lg border border-border px-3 py-2 text-sm"
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" disabled className="text-sm">
            Log work
          </Button>
        </footer>
      </form>
    </dialog>
  );
}
