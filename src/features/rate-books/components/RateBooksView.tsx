"use client";
import { useState } from "react";
import { DollarSign, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { EmptyState } from "@/components/ui/WorkspaceTable";
import { useAppSelector } from "@/store/hooks";
import { dateKey } from "@/lib/date";
import type {
  RateBook,
  RateBooksPreview,
  RateEntry,
} from "../rate-books.types";
import { blankBook, blankRate, copyVersion } from "../rate-books.utils";
import { RateBookTable, type BookAction } from "./RateBookTable";
import { RateBookDetail } from "./RateBookDetail";
import { RateBookDialog } from "./RateBookDialog";
import { RateEntryDialog } from "./RateEntryDialog";

type Dialog =
  | { kind: "book"; book: RateBook; editing: boolean }
  | { kind: "rate"; bookId: string; entry: RateEntry; editing: boolean }
  | {
      kind: "confirm";
      action: "retire" | "delete";
      book: RateBook;
      entry?: RateEntry;
    };
export function RateBooksView({
  previewData,
}: {
  previewData?: RateBooksPreview;
}) {
  const org = useAppSelector((s) => s.workspace.activeOrganizationId);
  const location = useAppSelector((s) => s.workspace.activeLocationId);
  return (
    <RateBooksBoard
      key={JSON.stringify([org, location])}
      previewData={org ? previewData : undefined}
    />
  );
}
function RateBooksBoard({ previewData }: { previewData?: RateBooksPreview }) {
  const [books, setBooks] = useState(previewData?.books ?? []);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const selected = books.find((b) => b.id === selectedId);
  const close = () => setDialog(null);
  function saveBook(book: RateBook) {
    setBooks((p) =>
      p.some((b) => b.id === book.id)
        ? p.map((b) => (b.id === book.id ? book : b))
        : [book, ...p],
    );
    setSelectedId(book.id);
    close();
  }
  function bookAction(action: BookAction, book: RateBook) {
    if (!previewData) return;
    if (action === "edit") setDialog({ kind: "book", book, editing: true });
    else if (action === "version") saveBook(copyVersion(book, books));
    else setDialog({ kind: "confirm", action, book });
  }
  function saveRate(bookId: string, entry: RateEntry) {
    setBooks((p) =>
      p.map((b) =>
        b.id === bookId && b.status === "Draft"
          ? {
              ...b,
              rates: b.rates.some((r) => r.id === entry.id)
                ? b.rates.map((r) => (r.id === entry.id ? entry : r))
                : [...b.rates, entry],
            }
          : b,
      ),
    );
    close();
  }
  function confirm() {
    if (dialog?.kind !== "confirm") return;
    const { book, entry, action } = dialog;
    if (entry)
      setBooks((p) =>
        p.map((b) =>
          b.id === book.id && b.status === "Draft"
            ? { ...b, rates: b.rates.filter((r) => r.id !== entry.id) }
            : b,
        ),
      );
    else if (action === "retire")
      setBooks((p) =>
        p.map((b) =>
          b.id === book.id ? { ...b, status: "Retired", active: false } : b,
        ),
      );
    else if (book.status === "Draft") {
      setBooks((p) => p.filter((b) => b.id !== book.id));
      if (selectedId === book.id) setSelectedId(null);
    }
    close();
  }
  return (
    <section className="min-w-0 space-y-5">
      <PageHeader
        title="Rate Books"
        description="Configurable billing rates and internal costs, assigned to customers, projects, work orders, and locations."
        breadcrumbs={[]}
        icon={<DollarSign className="size-4" />}
        actions={
          <Button
            disabled={!previewData}
            className="gap-2 text-sm"
            onClick={() =>
              setDialog({
                kind: "book",
                book: blankBook(crypto.randomUUID()),
                editing: false,
              })
            }
          >
            <Plus className="size-4" />
            New Rate Book
          </Button>
        }
      />
      {!previewData && (
        <p className="text-xs text-muted-foreground" role="status">
          Rate books are not connected to the server yet.
        </p>
      )}
      {previewData && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample rates only. Changes are not persisted or
          applied to billing.
        </p>
      )}
      <RateBookTable
        books={books}
        onSelect={(b) => setSelectedId(b.id)}
        onAction={bookAction}
      />
      {selected ? (
        <RateBookDetail
          key={selected.id}
          book={selected}
          onClose={() => setSelectedId(null)}
          onBookAction={bookAction}
          onAdd={(kind) =>
            setDialog({
              kind: "rate",
              bookId: selected.id,
              entry: blankRate(kind, crypto.randomUUID(), dateKey(new Date())),
              editing: false,
            })
          }
          onEdit={(entry) =>
            setDialog({
              kind: "rate",
              bookId: selected.id,
              entry,
              editing: true,
            })
          }
          onDelete={(entry) =>
            setDialog({
              kind: "confirm",
              action: "delete",
              book: selected,
              entry,
            })
          }
        />
      ) : (
        <div className="wt-surface flex min-h-56 items-center justify-center">
          <EmptyState
            title="Select a rate book"
            description="Click a row above to manage its labor, equipment, travel, and material rates."
            icon={DollarSign}
          />
        </div>
      )}
      {previewData && dialog?.kind === "book" && (
        <RateBookDialog
          book={dialog.book}
          editing={dialog.editing}
          targets={previewData.targets}
          onClose={close}
          onSave={saveBook}
        />
      )}
      {previewData && dialog?.kind === "rate" && (
        <RateEntryDialog
          entry={dialog.entry}
          editing={dialog.editing}
          assets={previewData.assets}
          onClose={close}
          onSave={(entry) => saveRate(dialog.bookId, entry)}
        />
      )}
      {dialog?.kind === "confirm" && (
        <FormDialog
          title={
            dialog.action === "retire"
              ? "Retire rate book?"
              : dialog.entry
                ? "Delete rate?"
                : "Delete draft rate book?"
          }
          onClose={close}
          className="max-w-sm"
        >
          <p className="my-5 text-sm text-muted-foreground">
            {dialog.action === "retire"
              ? `Retire ${dialog.book.name} for new billable work? Existing versions will remain available.`
              : `Delete ${dialog.entry?.name || dialog.book.name} from this preview?`}
          </p>
          <div className="flex justify-end gap-2">
            <button className={recordOutline} onClick={close}>
              Cancel
            </button>
            <Button className="text-sm" onClick={confirm}>
              {dialog.action === "retire" ? "Retire" : "Delete"}
            </Button>
          </div>
        </FormDialog>
      )}
    </section>
  );
}
