"use client";
import { useState, type FormEvent } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { CatalogDefinition } from "../financial-catalogs";
import type { CatalogRow } from "../financial-settings.types";
import { CatalogFields } from "./CatalogFields";

export function FinancialCatalog<T extends CatalogRow>({
  definition,
  rows,
  onChange,
}: {
  definition: CatalogDefinition<T>;
  rows: readonly T[];
  onChange: (rows: readonly T[]) => void;
}) {
  const [editing, setEditing] = useState<T | null>(null);
  const [deleting, setDeleting] = useState<T | null>(null);
  const [addError, setAddError] = useState("");
  const [editError, setEditError] = useState("");

  function save(event: FormEvent<HTMLFormElement>, row?: T) {
    event.preventDefault();
    const element = event.currentTarget;
    const setError = row ? setEditError : setAddError;
    try {
      const result = definition.read(
        new FormData(element),
        row?.id ?? "preview-" + crypto.randomUUID(),
      );
      const code = result.code.toLowerCase();
      if (
        rows.some(
          (item) =>
            item.id !== row?.id &&
            (code
              ? item.code.toLowerCase() === code
              : !item.code &&
                item.name.toLowerCase() === result.name.toLowerCase()),
        )
      )
        throw new Error("A record with this code or name already exists.");
      const updated = row
        ? rows.map((item) => (item.id === row.id ? result : item))
        : [...rows, result];
      onChange(definition.afterSave?.(updated, result) ?? updated);
      setError("");
      if (row) setEditing(null);
      else element.reset();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to update this preview record.",
      );
    }
  }
  const columns: ExportableColumn<T>[] = [
    ...definition.columns,
    {
      key: "actions",
      header: "Actions",
      hideable: false,
      className: "w-px text-right!",
      render: (row) => (
        <div className="flex items-center justify-end gap-1 whitespace-nowrap">
          <button
            type="button"
            aria-label={"Edit " + row.name}
            title="Edit"
            className="grid size-8 place-items-center rounded-md hover:bg-accent wt-focus-ring"
            onClick={() => {
              setEditError("");
              setEditing(row);
            }}
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            aria-label={"Delete " + row.name}
            title="Delete"
            className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive wt-focus-ring"
            onClick={() => setDeleting(row)}
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      ),
    },
  ];
  const inputCount = definition.fields.filter(
    (field) => !field.editOnly,
  ).length;
  return (
    <>
      <ExportableTable
        title={definition.title}
        description={definition.description}
        columns={columns}
        rows={rows}
        filename={definition.filename}
        empty={
          <p className="px-4 py-8 text-center text-sm text-muted-foreground">
            No {definition.title.toLowerCase()} yet.
          </p>
        }
        beforeTable={
          <form
            onSubmit={(event) => save(event)}
            className="flex flex-wrap items-end gap-3"
          >
            <div
              className={
                "grid min-w-0 flex-1 basis-full gap-3 sm:grid-cols-2 xl:basis-0 " +
                (inputCount === 4 ? "xl:grid-cols-4" : "xl:grid-cols-3")
              }
            >
              <CatalogFields fields={definition.fields} />
            </div>
            <Button type="submit" className="h-9 gap-2 text-sm">
              <Plus className="size-4" /> Add
            </Button>
            {addError && (
              <p role="alert" className="w-full text-xs text-destructive">
                {addError}
              </p>
            )}
          </form>
        }
      />
      {editing && (
        <FormDialog
          title={"Edit " + definition.singular}
          description="Update this preview record."
          onClose={() => setEditing(null)}
          className="max-w-lg"
        >
          <form
            onSubmit={(event) => save(event, editing)}
            className="mt-4 space-y-4"
          >
            <input type="hidden" name="editing" value="true" />
            <div className="grid gap-4 sm:grid-cols-2">
              <CatalogFields fields={definition.fields} row={editing} />
            </div>
            {editError && (
              <p role="alert" className="text-xs text-destructive">
                {editError}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                className={recordOutline}
                onClick={() => setEditing(null)}
              >
                Cancel
              </button>
              <Button type="submit" className="text-sm">
                Save changes
              </Button>
            </div>
          </form>
        </FormDialog>
      )}
      {deleting && (
        <FormDialog
          title={"Delete " + definition.singular}
          description={"Remove " + deleting.name + " from this preview?"}
          className="max-w-sm"
          onClose={() => setDeleting(null)}
        >
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              className={recordOutline}
              onClick={() => setDeleting(null)}
            >
              Cancel
            </button>
            <Button
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 text-sm"
              onClick={() => {
                onChange(rows.filter((row) => row.id !== deleting.id));
                setDeleting(null);
              }}
            >
              Delete
            </Button>
          </div>
        </FormDialog>
      )}
    </>
  );
}
