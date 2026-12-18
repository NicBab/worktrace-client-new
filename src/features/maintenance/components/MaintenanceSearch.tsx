import { Search } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";

export function MaintenanceSearch({
  label,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  return (
    <label className="relative w-full sm:w-48">
      <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        aria-label={label}
        placeholder="Search..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        className={`${compactField} w-full pl-9 disabled:opacity-60`}
      />
    </label>
  );
}
