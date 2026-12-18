"use client";

import { useState } from "react";
import { ArrowUpDown, Search } from "lucide-react";
import { SectionCard, compactField } from "@/components/ui/WorkspaceTable";
import { SelectField } from "@/components/ui/SelectField";

const statuses = [
  "Draft",
  "Submitted",
  "Approved",
  "Rejected",
  "Reimbursed",
  "Posted to billing",
];

const columns = [
  "Date",
  "Category",
  "Job",
  "Description",
  "Amount",
  "Status",
  "Receipt",
] as const;
type SortColumn = "Date" | "Category" | "Amount";

export function EmployeeExpenses() {
  const [sort, setSort] = useState<{
    column: SortColumn;
    direction: "ascending" | "descending";
  }>({ column: "Date", direction: "descending" });

  function changeSort(column: SortColumn) {
    setSort((previous) => ({
      column,
      direction:
        previous.column === column && previous.direction === "ascending"
          ? "descending"
          : "ascending",
    }));
  }

  return (
    <SectionCard>
      <div
        className="flex flex-wrap items-center gap-2 border-b border-border p-3"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div className="relative min-w-0" style={{ flex: "1 1 230px" }}>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            aria-label="Search expenses"
            placeholder="Search description, job, vendor..."
            className={`${compactField} h-8! w-full min-w-0 bg-transparent pl-9`}
          />
        </div>
        <div style={{ flex: "0 1 160px", minWidth: 140 }}>
          <SelectField
            aria-label="Filter status"
            defaultValue=""
            className="h-8! bg-transparent text-xs!"
          >
            <option value="">All statuses</option>
            {statuses.map((status) => (
              <option key={status}>{status}</option>
            ))}
          </SelectField>
        </div>
        <div
          className="flex min-w-0 flex-wrap items-center gap-2"
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <input
            type="date"
            aria-label="From date"
            className={`${compactField} h-8! bg-transparent px-2`}
            style={{ width: 144, minWidth: 0, flexShrink: 0 }}
          />
          <span className="text-xs text-muted-foreground">to</span>
          <input
            type="date"
            aria-label="To date"
            className={`${compactField} h-8! bg-transparent px-2`}
            style={{ width: 144, minWidth: 0, flexShrink: 0 }}
          />
        </div>
      </div>
      <div className="min-w-0 overflow-x-auto">
        <table
          className="w-full text-sm"
          aria-label="Expenses"
          style={{ minWidth: 620 }}
        >
          <thead className="border-b border-border text-left text-xs text-muted-foreground">
            <tr>
              {columns.map((column) => {
                const sortable =
                  column === "Date" ||
                  column === "Category" ||
                  column === "Amount";
                return (
                  <th
                    key={column}
                    scope="col"
                    aria-sort={
                      sort.column === column ? sort.direction : undefined
                    }
                    className="whitespace-nowrap px-3 py-2 font-medium"
                  >
                    {sortable ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 hover:text-foreground wt-focus-ring"
                        onClick={() => changeSort(column)}
                      >
                        {column}
                        <ArrowUpDown
                          className="size-3 opacity-60"
                          aria-hidden="true"
                        />
                      </button>
                    ) : (
                      column
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan={7}
                className="px-4 py-10 text-center text-sm text-muted-foreground"
              >
                No expenses submitted yet.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
