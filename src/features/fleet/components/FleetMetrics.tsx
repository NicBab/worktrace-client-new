import { Car, Gauge, MapPin, Wrench } from "lucide-react";
import type { FleetVehicle } from "../fleet.types";
import { formatFleetMiles } from "../fleet.utils";

export function FleetMetrics({
  vehicles,
}: {
  vehicles?: readonly FleetVehicle[];
}) {
  const fleetMiles = vehicles?.reduce(
    (sum, vehicle) => sum + (vehicle.mileage ?? 0),
    0,
  );
  const metrics = [
    {
      label: "Total Vehicles",
      value: vehicles?.length,
      icon: Car,
      color: "text-primary",
    },
    {
      label: "In Service",
      value: vehicles?.filter(
        ({ status }) => status === "assigned" || status === "in_use",
      ).length,
      icon: Gauge,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
    {
      label: "Out of Service",
      value: vehicles?.filter(
        ({ status }) => status === "out_of_service" || status === "maintenance",
      ).length,
      icon: Wrench,
      color: "text-destructive",
    },
    {
      label: "Fleet Miles",
      value: formatFleetMiles(fleetMiles, true),
      icon: MapPin,
      color: "text-muted-foreground",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface space-y-1.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <Icon className={`size-4 shrink-0 ${color}`} aria-hidden="true" />
          </div>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
