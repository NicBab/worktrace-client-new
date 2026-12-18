import { SectionCard } from "@/components/ui/WorkspaceTable";

export function MyDocumentsTable() {
  return (
    <SectionCard>
      <div className="min-w-0 overflow-x-auto">
        <table className="w-full text-sm" aria-label="My documents">
          <thead className="border-b border-border text-left text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">
                Title
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Category
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                File
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Added
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan={5}
                className="px-4 py-10 text-center text-sm text-muted-foreground"
              >
                No documents yet. Add your certifications or licenses.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
