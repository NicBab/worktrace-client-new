"use client";
import { useState } from "react";
import { Copy, Pencil, Power, Trash2 } from "lucide-react";
import { DotBadge } from "@/components/ui/DotBadge";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { SelectField } from "@/components/ui/SelectField";
import { SearchInput } from "@/components/ui/WorkspaceTable";
import { assignments, statuses, type RateBook } from "../rate-books.types";

export type BookAction = "edit" | "version" | "retire" | "delete";
export const iconButton =
  "inline-grid size-8 place-items-center rounded-md hover:bg-accent wt-focus-ring disabled:opacity-40 disabled:cursor-not-allowed";
export function BookBadge({ book }: { book: RateBook }) {
  return (
    <DotBadge tone={book.status === "Active" ? "emerald" : "neutral"}>
      {book.status}
    </DotBadge>
  );
}
export function RateBookTable({
  books,
  onSelect,
  onAction,
}: {
  books: RateBook[];
  onSelect: (book: RateBook) => void;
  onAction: (action: BookAction, book: RateBook) => void;
}) {
  const [search, setSearch] = useState("");
  const [assignment, setAssignment] = useState("all");
  const [status, setStatus] = useState("all");
  const rows = books.filter(
    (b) =>
      (assignment === "all" || b.assignment === assignment) &&
      (status === "all" || b.status === status) &&
      [b.name, b.targetName, b.customerName, b.description].some((s) =>
        s.toLowerCase().includes(search.trim().toLowerCase()),
      ),
  );
  const columns: ExportableColumn<RateBook>[] = [
    {
      key: "name",
      header: "Rate book",
      className: "w-[43%]",
      render: (b) => (
        <div>
          <p className="font-medium">{b.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            v{b.version} · {b.assignment}
          </p>
        </div>
      ),
      exportValue: (b) => `${b.name} (v${b.version} · ${b.assignment})`,
    },
    {
      key: "assigned",
      header: "Assigned to",
      className: "w-[18%]",
      render: (b) => b.targetName,
      exportValue: (b) => b.targetName,
    },
    {
      key: "status",
      header: "Status",
      render: (b) => <BookBadge book={b} />,
      exportValue: (b) => b.status,
    },
    {
      key: "actions",
      header: "actions",
      className: "text-right",
      hideable: false,
      render: (b) => (
        <div className="flex justify-end gap-0.5">
          <button
            className={iconButton}
            title="Edit rate book"
            aria-label={`Edit ${b.name}`}
            onClick={() => onAction("edit", b)}
          >
            <Pencil className="size-4" />
          </button>
          <button
            className={iconButton}
            title="New version"
            aria-label={`New version of ${b.name}`}
            onClick={() => onAction("version", b)}
          >
            <Copy className="size-4" />
          </button>
          <button
            className={iconButton}
            title="Retire rate book"
            aria-label={`Retire ${b.name}`}
            disabled={b.status === "Retired"}
            onClick={() => onAction("retire", b)}
          >
            <Power className="size-4" />
          </button>
          <button
            className={iconButton + " text-muted-foreground"}
            title={
              b.status === "Draft"
                ? "Delete draft"
                : "Only drafts can be deleted"
            }
            aria-label={`Delete ${b.name}`}
            disabled={b.status !== "Draft"}
            onClick={() => onAction("delete", b)}
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ];
  return (
    <ExportableTable
      columns={columns}
      rows={rows}
      filename="rate-books.csv"
      onOpen={onSelect}
      empty={
        <p className="p-8 text-center text-sm text-muted-foreground">
          No rate books found.
        </p>
      }
      controls={
        <div className="flex w-full flex-wrap items-center gap-2">
          <div className="min-w-48 flex-1">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search rate books, customers, jobs..."
              label="Search rate books"
            />
          </div>
          <SelectField
            aria-label="Filter assignments"
            value={assignment}
            onChange={(e) => setAssignment(e.target.value)}
          >
            <option value="all">All assignments</option>
            {assignments.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </SelectField>
          <SelectField
            aria-label="Filter statuses"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="all">All statuses</option>
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </SelectField>
        </div>
      }
    />
  );
}
