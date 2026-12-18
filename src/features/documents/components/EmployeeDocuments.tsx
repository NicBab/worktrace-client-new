"use client";

import { useState } from "react";
import { FileText, FolderOpen, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CustomerDocuments } from "./CustomerDocuments";
import { EmployeeDocumentDialog } from "./EmployeeDocumentDialog";
import { MyDocumentsTable } from "./MyDocumentsTable";

const tabs = [
  { id: "mine", label: "My documents", icon: FolderOpen },
  { id: "customer", label: "Customer documents", icon: FileText },
] as const;

export function EmployeeDocuments() {
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("mine");
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="min-w-0 space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">Documents</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Your files, plus documents shared by a customer.
          </p>
        </div>
        {activeTab === "mine" && (
          <Button
            className="h-8 shrink-0 gap-2 px-3! py-0! text-xs"
            onClick={() => setDialogOpen(true)}
          >
            <Plus className="size-3.5" aria-hidden="true" />
            Add document
          </Button>
        )}
      </header>

      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Document views"
      >
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`flex h-9 items-center gap-2 rounded-lg border px-3 text-sm transition-colors wt-focus-ring ${
              activeTab === id
                ? "border-primary/40 bg-primary/10 font-medium text-primary"
                : "border-border text-muted-foreground hover:bg-accent/50"
            }`}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {activeTab === "mine" ? <MyDocumentsTable /> : <CustomerDocuments />}

      {dialogOpen && (
        <EmployeeDocumentDialog onClose={() => setDialogOpen(false)} />
      )}
    </div>
  );
}
