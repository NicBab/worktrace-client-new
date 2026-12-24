"use client";
import { useState } from "react";
import {
  Copy,
  MapPin,
  Package,
  Pencil,
  Plus,
  Power,
  Truck,
  Users,
  X,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SectionTabs } from "@/components/ui/SectionTabs";
import type { RateBook, RateEntry, RateKind } from "../rate-books.types";
import { effectiveWindow } from "../rate-books.utils";
import { rateColumns } from "../rate-columns";
import { BookBadge, iconButton, type BookAction } from "./RateBookTable";

const tabs = [
  { key: "labor", label: "Labor", icon: Users },
  { key: "equipment", label: "Equipment", icon: Truck },
  { key: "travel", label: "Travel", icon: MapPin },
  { key: "materials", label: "Materials", icon: Package },
] as const;
const content: Record<
  RateKind,
  { title: string; description: string; add: string }
> = {
  labor: {
    title: "Labor rates",
    description:
      "Customer billing rates and internal fully burdened cost per classification.",
    add: "Add labor rate",
  },
  equipment: {
    title: "Equipment & vehicle rates",
    description: "Hourly, daily, mileage, and flat charges with internal cost.",
    add: "Add equipment rate",
  },
  travel: {
    title: "Travel, mileage & per diem",
    description: "Billing rate and internal cost per unit of travel charge.",
    add: "Add travel rate",
  },
  materials: {
    title: "Material, subcontractor & service markup",
    description: "How cost is marked up to the customer on billable charges.",
    add: "Add pricing rule",
  },
};
export function RateBookDetail({
  book,
  onClose,
  onBookAction,
  onAdd,
  onEdit,
  onDelete,
}: {
  book: RateBook;
  onClose: () => void;
  onBookAction: (action: BookAction, book: RateBook) => void;
  onAdd: (kind: RateKind) => void;
  onEdit: (rate: RateEntry) => void;
  onDelete: (rate: RateEntry) => void;
}) {
  const [tab, setTab] = useState<RateKind>("labor");
  const draft = book.status === "Draft";
  const actionTitle = draft
    ? ""
    : "Create a new version to change published rates.";
  const columns: ExportableColumn<RateEntry>[] = [
    ...rateColumns[tab],
    {
      key: "actions",
      header: "actions",
      hideable: false,
      className: "text-right",
      render: (r) => (
        <div className="flex justify-end gap-0.5">
          {!r.active && (
            <span className="self-center text-xs text-muted-foreground">
              Inactive
            </span>
          )}
          <button
            aria-label={`Edit ${r.name || "pricing rule"}`}
            title={actionTitle || "Edit rate"}
            disabled={!draft}
            onClick={() => onEdit(r)}
            className={iconButton}
          >
            <Pencil className="size-4" />
          </button>
          <button
            aria-label={`Delete ${r.name || "pricing rule"}`}
            title={actionTitle || "Delete rate"}
            disabled={!draft}
            onClick={() => onDelete(r)}
            className={iconButton + " text-muted-foreground"}
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ];
  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-medium">{book.name}</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {book.assignment} · {book.targetName} · v{book.version}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <BookBadge book={book} />
          <button
            className={recordOutline}
            onClick={() => onBookAction("edit", book)}
          >
            <Pencil className="size-4" />
            Edit
          </button>
          <button
            className={recordOutline}
            onClick={() => onBookAction("version", book)}
          >
            <Copy className="size-4" />
            New version
          </button>
          <button
            className={recordOutline}
            disabled={book.status === "Retired"}
            onClick={() => onBookAction("retire", book)}
          >
            <Power className="size-4" />
            Retire
          </button>
          <button
            className={iconButton}
            aria-label="Close rate book"
            onClick={onClose}
          >
            <X className="size-4" />
          </button>
        </div>
      </header>
      <dl className="grid gap-3 border-b border-border px-4 py-3 sm:grid-cols-3">
        {[
          ["Effective window", effectiveWindow(book)],
          ["Customer", book.customerName],
          ["Applies to", book.targetName],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-1 text-sm">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="space-y-3 px-4 py-4">
        {book.replacesName && (
          <p className="text-xs text-muted-foreground">
            Replaces {book.replacesName}
          </p>
        )}
        {book.description && (
          <p className="text-sm text-muted-foreground">{book.description}</p>
        )}
        <SectionTabs
          tabs={tabs}
          value={tab}
          onChange={setTab}
          label="Rate categories"
        />
        <p className="text-xs text-muted-foreground">
          Rate books apply by specificity — work order, then project, then
          location, then customer, then company default. Historical transactions
          keep the rate they were billed at.
        </p>
      </div>
      <div className="[&>section]:rounded-none [&>section]:border-x-0 [&>section]:border-b-0">
        <ExportableTable
          key={tab}
          title={content[tab].title}
          description={content[tab].description}
          controls={
            <Button
              title={actionTitle || content[tab].add}
              disabled={!draft}
              className="gap-2 text-sm"
              onClick={() => onAdd(tab)}
            >
              <Plus className="size-4" />
              {content[tab].add}
            </Button>
          }
          rows={book.rates.filter((r) => r.kind === tab)}
          columns={columns}
          filename={`rate-book-v${book.version}-${tab}.csv`}
          empty={
            <p className="px-4 py-8 text-center text-sm text-muted-foreground">
              No rates configured yet.
            </p>
          }
        />
      </div>
    </section>
  );
}
