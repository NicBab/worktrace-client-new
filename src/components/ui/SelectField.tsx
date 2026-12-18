import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";

export function SelectField({
  className = "",
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative min-w-0">
      <select
        {...props}
        className={`${compactField} block w-full min-w-0 appearance-none pr-9 ${className}`}
        style={{ width: "100%", minWidth: 0, ...props.style }}
      >
        {children}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}
