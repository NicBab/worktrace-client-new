"use client";
import { useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Button } from "@/components/ui/Button";
import { recordOutline } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { CustomerSignature } from "../customer-reports.types";
export function CustomerReportSignature({
  onSign,
}: {
  onSign: (signature: CustomerSignature) => Promise<void>;
}) {
  const [method, setMethod] = useState<"typed" | "drawn">("typed");
  const [name, setName] = useState("");
  const [typed, setTyped] = useState("");
  const [drawn, setDrawn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  function point(e: PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    return [
      ((e.clientX - rect.left) * e.currentTarget.width) / rect.width,
      ((e.clientY - rect.top) * e.currentTarget.height) / rect.height,
    ] as const;
  }
  function start(e: PointerEvent<HTMLCanvasElement>) {
    if (busy) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    drawing.current = true;
    ctx.beginPath();
    ctx.moveTo(...point(e));
    ctx.strokeStyle = "#4f46e5";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
  }
  function move(e: PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    ctx.lineTo(...point(e));
    ctx.stroke();
    setDrawn(true);
  }
  function clear() {
    const c = canvas.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    setDrawn(false);
  }
  async function submit() {
    if (!confirmed || !name.trim() || busy) return;
    const signature =
      method === "typed"
        ? typed.trim()
        : drawn
          ? canvas.current?.toDataURL("image/png")
          : "";
    if (!signature) return;
    setBusy(true);
    setError("");
    try {
      await onSign({ method, name: name.trim(), signature });
    } catch {
      setError("Unable to submit signature. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      className="space-y-3 p-4"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
    >
      <label className="block text-sm">
        Representative name
        <input
          className={compactField + " mt-1 block w-full"}
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={busy}
        />
      </label>
      <div className="flex gap-2">
        {(["typed", "drawn"] as const).map((m) => (
          <button
            type="button"
            key={m}
            aria-pressed={method === m}
            disabled={busy}
            className={
              recordOutline +
              (method === m
                ? " border-primary/40 bg-primary/10 text-primary"
                : "")
            }
            onClick={() => {
              setMethod(m);
              setDrawn(false);
            }}
          >
            {m === "typed" ? "Type signature" : "Draw signature"}
          </button>
        ))}
      </div>
      {method === "typed" ? (
        <label className="block text-sm">
          Signature
          <input
            className={compactField + " wt-signature-script mt-1 block w-full"}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            disabled={busy}
            required
          />
        </label>
      ) : (
        <div>
          <canvas
            ref={canvas}
            width={700}
            height={180}
            aria-label="Signature drawing area"
            className="h-36 w-full touch-none rounded-lg border border-border bg-white"
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={() => {
              drawing.current = false;
            }}
            onPointerCancel={() => {
              drawing.current = false;
            }}
          />
          <button
            type="button"
            onClick={clear}
            className={recordOutline + " mt-2"}
            disabled={busy}
          >
            Clear signature
          </button>
        </div>
      )}
      <label className="flex items-start gap-2 text-xs text-muted-foreground">
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => setConfirmed(e.target.checked)}
          disabled={busy}
        />
        I confirm that I am authorized to sign off on this report.
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex justify-end">
        <Button
          type="submit"
          className="text-sm"
          disabled={
            busy ||
            !confirmed ||
            !name.trim() ||
            (method === "typed" ? !typed.trim() : !drawn)
          }
        >
          {busy ? "Submitting…" : "Sign off"}
        </Button>
      </div>
    </form>
  );
}
