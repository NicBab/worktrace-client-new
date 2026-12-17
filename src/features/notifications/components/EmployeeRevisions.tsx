"use client";
import Link from "next/link";
import { useEmployeeRevisions } from "@/features/notifications/hooks/useEmployeeRevisions";
import { revisionAge } from "@/lib/date";
export function EmployeeRevisions() {
  const rows = useEmployeeRevisions();
  return (
    <section className="wt-surface overflow-hidden">
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-semibold">Notifications</h2>
        <p className="text-xs text-muted-foreground">
          Reports and timesheets sent back for correction
        </p>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border text-xs text-muted-foreground">
            <tr>
              {["Report", "Type", "Reason", "Updated", ""].map((label, i) => (
                <th
                  key={i}
                  scope="col"
                  className="whitespace-nowrap px-4 py-2 font-medium"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-muted-foreground"
                >
                  No reports or timesheets need revision.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0">
                <td className="whitespace-nowrap px-4 py-3">{row.number}</td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {row.type}
                </td>
                <td
                  className="max-w-xs truncate px-4 py-3 text-muted-foreground"
                  title={row.reason}
                >
                  {row.reason}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                  {revisionAge(row.updatedAt)}
                </td>
                <td className="px-4 py-3">
                  <Link
                    className="text-primary hover:underline"
                    href={row.href}
                  >
                    Open
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
