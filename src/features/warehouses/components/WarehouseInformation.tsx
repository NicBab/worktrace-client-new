import { MapPin } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { Warehouse } from "../warehouses.types";
import { getWarehouseTypeLabel, WarehouseTypeBadge } from "./WarehouseTypeBadge";

export function getWarehouseInformation(
  warehouse: Warehouse,
): [string, string][] {
  return [
    ["Code", warehouse.code],
    ["Name", warehouse.name],
    ["Type", getWarehouseTypeLabel(warehouse.warehouseType)],
    ["Status", warehouse.status === "active" ? "Active" : "Inactive"],
    ["Manager", warehouse.managerName ?? ""],
    ["Phone", warehouse.phone ?? ""],
    ["Hours", warehouse.hours ?? ""],
    ["Default", warehouse.isDefault ? "Yes" : "No"],
    ["Address", warehouse.address ?? ""],
    ["City", warehouse.city ?? ""],
    ["State", warehouse.state ?? ""],
    ["Zip", warehouse.zip ?? ""],
    ["Notes", warehouse.notes ?? ""],
  ];
}

export function WarehouseInformation({ warehouse }: { warehouse: Warehouse }) {
  const location = [warehouse.city, warehouse.state, warehouse.zip]
    .filter(Boolean)
    .join(", ");
  const fields = [
    {
      label: "Type",
      value: <WarehouseTypeBadge type={warehouse.warehouseType} />,
    },
    {
      label: "Status",
      value: (
        <span
          className={
            warehouse.status === "active"
              ? "text-success"
              : "text-muted-foreground"
          }
        >
          {warehouse.status === "active" ? "Active" : "Inactive"}
        </span>
      ),
    },
    { label: "Manager", value: warehouse.managerName || "—" },
    { label: "Phone", value: warehouse.phone || "—" },
    { label: "Hours", value: warehouse.hours || "—" },
    ...(warehouse.isDefault
      ? [
          {
            label: "Default",
            value: <span className="font-medium text-primary">Yes</span>,
          },
        ]
      : []),
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <SectionCard title="Warehouse Details">
        <dl className="space-y-2 px-4 py-4 text-sm">
          {fields.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="min-w-0 break-words text-right">{value}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>
      <SectionCard title="Location">
        <div className="space-y-3 px-4 py-4 text-sm">
          {warehouse.address || location ? (
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 space-y-2">
                {warehouse.address && <p>{warehouse.address}</p>}
                {location && (
                  <p className="text-muted-foreground">{location}</p>
                )}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground">No address on file.</p>
          )}
          {warehouse.notes && (
            <p className="border-t border-border pt-2 text-xs text-muted-foreground">
              {warehouse.notes}
            </p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
