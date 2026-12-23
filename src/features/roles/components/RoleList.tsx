import { Lock } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { PreviewRole } from "../roles.types";

export function RoleList({
  roles,
  selectedId,
  disabled,
  onSelect,
}: {
  roles: readonly PreviewRole[];
  selectedId: string;
  disabled: boolean;
  onSelect: (role: PreviewRole) => void;
}) {
  return (
    <SectionCard title="Roles">
      <div className="space-y-0.5 p-2">
        {roles.map((role) => (
          <button
            key={role.id}
            type="button"
            aria-pressed={role.id === selectedId}
            disabled={disabled && role.id !== selectedId}
            onClick={() => onSelect(role)}
            className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm wt-focus-ring disabled:cursor-not-allowed disabled:opacity-60 ${role.id === selectedId ? "bg-primary/10" : "hover:bg-accent"}`}
          >
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: role.color }}
              aria-hidden="true"
            />
            <span className="min-w-0 flex-1 break-words font-medium">
              {role.name}
            </span>
            {role.isSystem ? (
              <Lock
                className="size-3 shrink-0 text-muted-foreground"
                aria-label="System role"
              />
            ) : (
              <span className="text-[10px] text-muted-foreground">custom</span>
            )}
          </button>
        ))}
      </div>
    </SectionCard>
  );
}
