"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Upload } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { BrandingSettings } from "../company-settings.types";

const colors = [
  { name: "Blue", value: "#3b82f6" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Green", value: "#10b981" },
  { name: "Amber", value: "#f59e0b" },
  { name: "Pink", value: "#ec4899" },
];
const allowedTypes = ["image/png", "image/jpeg", "image/svg+xml"];

export function BrandingSettingsPanel({
  value,
  onChange,
}: {
  value: BrandingSettings;
  onChange: (patch: Partial<BrandingSettings>) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const activeReader = useRef<FileReader | null>(null);
  const [error, setError] = useState("");
  useEffect(() => () => activeReader.current?.abort(), []);
  function selectLogo(file?: File) {
    activeReader.current?.abort();
    setError("");
    if (!file) return;
    if (!allowedTypes.includes(file.type) || file.size > 2 * 1024 * 1024) {
      setError("Choose a PNG, JPEG, or SVG image no larger than 2 MB.");
      return;
    }
    const reader = new FileReader();
    activeReader.current = reader;
    reader.onload = () => {
      if (activeReader.current === reader && typeof reader.result === "string")
        onChange({ logo: reader.result });
    };
    reader.onerror = () => setError("Unable to read this image.");
    reader.readAsDataURL(file);
  }
  return (
    <SectionCard title="Branding">
      <div className="space-y-5 p-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium">Company logo</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-border bg-muted/30">
              {value.logo ? (
                <Image
                  src={value.logo}
                  width={56}
                  height={56}
                  alt="Company logo"
                  unoptimized
                  className="size-14 object-contain"
                />
              ) : (
                <span className="text-xs text-muted-foreground">Logo</span>
              )}
            </div>
            <div>
              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg,image/svg+xml"
                className="hidden"
                onChange={(event) => {
                  selectLogo(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
              <button
                type="button"
                className={recordOutline + " text-xs"}
                onClick={() => fileInput.current?.click()}
              >
                <Upload className="size-4" /> Upload logo
              </button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            PNG or SVG, recommended 256×256.
          </p>
          {error && (
            <p role="alert" className="text-xs text-destructive">
              {error}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium">Accent color</p>
          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <button
                type="button"
                key={color.value}
                aria-label={color.name}
                aria-pressed={value.accentColor === color.value}
                style={{ backgroundColor: color.value }}
                onClick={() => onChange({ accentColor: color.value })}
                className={`size-7 rounded-full wt-focus-ring ${value.accentColor === color.value ? "ring-2 ring-foreground ring-offset-2 ring-offset-background" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
