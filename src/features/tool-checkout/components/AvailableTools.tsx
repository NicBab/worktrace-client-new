"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Panel } from "@/components/ui/ReportEditorUI";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { AvailableTool } from "@/features/tool-checkout/tool-checkout.types";
import { ToolCheckoutForm } from "./ToolCheckoutForm";

export function AvailableTools({ tools }: { tools: readonly AvailableTool[] }) {
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = tools.find((tool) => tool.id === selectedId);
  const term = search.trim().toLowerCase();
  const matches = tools
    .filter((tool) =>
      `${tool.assetNumber} ${tool.name} ${tool.category} ${tool.manufacturer ?? ""}`
        .toLowerCase()
        .includes(term),
    )
    .slice(0, term ? 20 : 12);

  return (
    <Panel title="Available tools" subtitle="Search the tool crib">
      <div className="space-y-3 p-4">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            aria-label="Search tools"
            placeholder="Search tool #, name, or category..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className={`${compactField} w-full min-w-0 bg-transparent pl-8 placeholder:text-muted-foreground`}
          />
        </div>
        <div
          className="max-h-64 overflow-y-auto rounded-lg border border-border divide-y divide-border"
          aria-label="Available tools list"
        >
          {matches.length ? (
            matches.map((tool) => (
              <button
                key={tool.id}
                type="button"
                aria-pressed={selectedId === tool.id}
                onClick={() => setSelectedId(tool.id)}
                className={`flex w-full items-center gap-2 px-3 py-2.5 text-left transition-colors wt-focus-ring ${selectedId === tool.id ? "bg-primary/10" : "hover:bg-accent/50"}`}
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-xs text-primary">
                    {tool.assetNumber}
                  </span>
                  <span className="block truncate text-sm">{tool.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {tool.category || "Tool"}
                  </span>
                </span>
              </button>
            ))
          ) : (
            <p className="px-3 py-6 text-center text-xs text-muted-foreground">
              {tools.length
                ? "No available tools match."
                : "Tool inventory is not connected yet."}
            </p>
          )}
        </div>
        {selected && (
          <ToolCheckoutForm
            key={selected.id}
            tool={selected}
            onCancel={() => setSelectedId(null)}
          />
        )}
      </div>
    </Panel>
  );
}
