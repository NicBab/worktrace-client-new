"use client";

import { useState } from "react";
import { Download, Ellipsis, ScrollText } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { compactField, SearchInput } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";
import { authApi } from "@/store/api/authApi";
import { useAppSelector } from "@/store/hooks";
import type { AuditLogEvent } from "../audit-log.types";
import { AuditLogDetailDialog } from "./AuditLogDetailDialog";

const timeRanges = [
  { value: "all", label: "All time", days: 0 },
  { value: "day", label: "Last 24 hours", days: 1 },
  { value: "week", label: "Last 7 days", days: 7 },
  { value: "month", label: "Last 30 days", days: 30 },
  { value: "quarter", label: "Last 90 days", days: 90 },
  { value: "year", label: "Last 12 months", days: 365 },
] as const;
type TimeRange = (typeof timeRanges)[number]["value"];
type Availability = "ready" | "loading" | "denied" | "unavailable" | "error";

function titleCase(value: string): string {
  if (value === "dlr") return "DLR";
  return value
    .split(/[_ ]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function createColumns(
  onOpen: (event: AuditLogEvent) => void,
): ExportableColumn<AuditLogEvent>[] {
  return [
    {
      key: "timestamp",
      header: "Timestamp",
      className: "whitespace-nowrap",
      render: (event) => {
        const date = new Date(event.createdAt);
        const day = date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
        return (
          <time dateTime={event.createdAt} className="block space-y-1">
            <span className="block">{day}</span>
            <span className="block text-xs text-muted-foreground">
              {date.toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}{" "}
              · {day}
            </span>
          </time>
        );
      },
      exportValue: (event) => new Date(event.createdAt).toISOString(),
    },
    {
      key: "user",
      header: "User",
      className: "whitespace-nowrap",
      render: (event) => (
        <span className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-medium text-primary"
          >
            {event.userName
              .split(/\s+/)
              .map((word) => word.charAt(0))
              .slice(0, 2)
              .join("")
              .toUpperCase()}
          </span>
          {event.userName}
        </span>
      ),
      exportValue: (event) => event.userName,
    },
    {
      key: "action",
      header: "Action",
      render: (event) => titleCase(event.action),
      exportValue: (event) => event.action,
    },
    {
      key: "module",
      header: "Module",
      className: "whitespace-nowrap",
      render: (event) => (
        <span className="text-muted-foreground">{titleCase(event.module)}</span>
      ),
      exportValue: (event) => event.module,
    },
    {
      key: "record",
      header: "Record",
      className: "whitespace-nowrap",
      render: (event) => (
        <span className="font-mono text-muted-foreground">
          {event.entityId}
        </span>
      ),
      exportValue: (event) => event.entityId,
    },
    {
      key: "device",
      header: "IP / Device",
      className: "whitespace-nowrap",
      render: (event) => (
        <div className="space-y-1 text-muted-foreground">
          <p>{event.ipAddress}</p>
          <p className="text-xs">{event.device}</p>
        </div>
      ),
      exportValue: (event) => `${event.ipAddress} · ${event.device}`,
    },
    {
      key: "details",
      header: "Details",
      render: (event) => (
        <span
          title={event.metadata}
          className="block min-w-36 max-w-80 truncate text-muted-foreground"
        >
          {event.metadata}
        </span>
      ),
      exportValue: (event) => event.metadata,
    },
    {
      key: "actions",
      header: "Actions",
      hideable: false,
      render: (event) => (
        <button
          type="button"
          aria-label={`View record details for ${event.entityId}, ${event.action}`}
          title="View record details"
          className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground wt-focus-ring"
          onClick={() => onOpen(event)}
        >
          <Ellipsis className="size-4" />
        </button>
      ),
    },
  ];
}

export function AuditLogView({
  previewEvents,
}: {
  previewEvents?: readonly AuditLogEvent[];
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const session = authApi.endpoints.currentUser.useQuery("office");
  const membership = session.currentData?.memberships.find(
    (member) => member.organizationId === organizationId,
  );
  const canRead =
    !session.isError &&
    !!membership &&
    ["OWNER", "ADMIN"].includes(membership.role);

  const availability: Availability = session.isError
    ? "error"
    : !organizationId || !session.currentData
      ? "loading"
      : !canRead
        ? "denied"
        : previewEvents
          ? "ready"
          : "unavailable";
  return (
    <AuditLogBoard
      key={JSON.stringify([
        organizationId,
        session.currentData?.user.id,
        membership?.role,
        availability,
      ])}
      availability={availability}
      events={availability === "ready" ? previewEvents : undefined}
    />
  );
}

function AuditLogBoard({
  availability,
  events,
}: {
  availability: Availability;
  events?: readonly AuditLogEvent[];
}) {
  const [search, setSearch] = useState("");
  const [timeRange, setTimeRange] = useState<TimeRange>("all");
  const [module, setModule] = useState("");
  const [action, setAction] = useState("");
  const [selected, setSelected] = useState<AuditLogEvent | null>(null);
  const [referenceTime] = useState(() => Date.now());
  const modules = [...new Set(events?.map((event) => event.module))].sort();
  const actions = [...new Set(events?.map((event) => event.action))].sort();
  const days = timeRanges.find((range) => range.value === timeRange)?.days ?? 0;
  const query = search.trim().toLowerCase();
  const rows = (events ?? [])
    .filter((event) => {
      const timestamp = Date.parse(event.createdAt);
      return (
        (!days ||
          (timestamp >= referenceTime - days * 86_400_000 &&
            timestamp <= referenceTime)) &&
        (!module || event.module === module) &&
        (!action || event.action === action) &&
        (!query ||
          [
            event.userName,
            event.action,
            event.module,
            titleCase(event.module),
            event.entityType,
            event.entityId,
            event.ipAddress,
            event.device,
            event.metadata,
            event.createdAt,
            new Date(event.createdAt).toLocaleDateString("en-US"),
          ]
            .join(" ")
            .toLowerCase()
            .includes(query))
      );
    })
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  const columns = createColumns(setSelected);
  const disabled = availability !== "ready";
  const messages: Record<Availability, string> = {
    ready: events?.length ? "No matching audit events" : "No audit events yet",
    loading: "Loading workspace…",
    denied: "You do not have access to the audit log.",
    unavailable: "Audit log data is not connected yet.",
    error: "Unable to verify your audit log permissions.",
  };

  function exportEvents() {
    const exportable = columns.filter((column) => column.exportValue);
    downloadCsv("audit-log-preview.csv", [
      exportable.map((column) => column.header),
      ...rows.map((event) =>
        exportable.map((column) => column.exportValue?.(event) ?? ""),
      ),
    ]);
  }

  return (
    <section className="space-y-5">
      <PageHeader
        breadcrumbs={["Administration", "Audit Log"]}
        title="Audit Log"
        description="Review recorded activity across your organization."
        icon={<ScrollText className="size-4" />}
        actions={
          <button
            type="button"
            className={recordOutline}
            disabled={disabled || !rows.length}
            onClick={exportEvents}
          >
            <Download className="size-4" /> Export
          </button>
        }
      />
      {events && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample events only. Not an actual audit trail.
        </p>
      )}
      <ExportableTable
        columns={columns}
        rows={rows}
        onOpen={setSelected}
        filename="audit-log-preview.csv"
        empty={
          <RecordEmpty
            message={messages[availability]}
            icon={<ScrollText className="size-5" />}
          />
        }
        controls={
          <div className="flex w-full flex-wrap items-center gap-2">
            <div className="min-w-52 flex-[1_1_100%] lg:flex-1">
              <SearchInput
                value={search}
                onChange={setSearch}
                label="Search audit events"
                placeholder="Search audit events..."
                disabled={disabled}
              />
            </div>
            <select
              aria-label="Time range"
              className={`${compactField} min-w-32 flex-1 lg:flex-none`}
              disabled={disabled}
              value={timeRange}
              onChange={(event) => {
                const range = timeRanges.find(
                  (option) => option.value === event.target.value,
                );
                if (range) setTimeRange(range.value);
              }}
            >
              {timeRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
            <select
              aria-label="Module"
              className={`${compactField} min-w-36 flex-1 lg:flex-none`}
              disabled={disabled}
              value={module}
              onChange={(event) => setModule(event.target.value)}
            >
              <option value="">All modules</option>
              {modules.map((value) => (
                <option key={value} value={value}>
                  {titleCase(value)}
                </option>
              ))}
            </select>
            <select
              aria-label="Action"
              className={`${compactField} min-w-36 flex-1 lg:flex-none`}
              disabled={disabled}
              value={action}
              onChange={(event) => setAction(event.target.value)}
            >
              <option value="">All actions</option>
              {actions.map((value) => (
                <option key={value} value={value}>
                  {titleCase(value)}
                </option>
              ))}
            </select>
          </div>
        }
      />
      {selected && events && (
        <AuditLogDetailDialog
          event={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
