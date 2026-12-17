export function exportTeam(rows: string[][]) {
  const cell = (value: string) => `"${(/^[\s]*[=+\-@\t\r]/.test(value) ? "'" + value : value).replaceAll('"', '""')}"`;
  const csv = [["Member", "Email", "Phone", "Role", "Status"], ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "team.csv";
  anchor.click();
  URL.revokeObjectURL(url);
}
