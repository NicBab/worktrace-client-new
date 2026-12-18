"use client";
import { useState } from "react";
import { ClipboardList, UserRound } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import {
  RecordPanel,
  RecordBadge,
  RecordFields,
  RecordEmpty,
  RecordRow,
} from "@/components/ui/RecordPanel";
import type { CustomerWorkOrder } from "../customer-work-orders.types";
export function CustomerWorkOrders({
  items,
  onBack,
  onDocument,
}: {
  items?: readonly CustomerWorkOrder[];
  onBack?: () => void;
  onDocument?: (id: string) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const order = items?.find((x) => x.id === selected);
  return (
    <div className="max-w-5xl space-y-4">
      {order ? (
        <>
          <PageHeader
            title={order.title}
            description={order.number}
            breadcrumbs={["Work Orders", order.number]}
            icon={<ClipboardList className="size-4" />}
            actions={<RecordBadge status={order.status} />}
            onBack={() => setSelected(null)}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <SectionCard title="Details">
              <RecordFields
                fields={[
                  {
                    label: "Status",
                    value: <RecordBadge status={order.status} />,
                  },
                  {
                    label: "Priority",
                    value: <RecordBadge status={order.priority} />,
                  },
                  {
                    label: "Scheduled",
                    value: order.scheduled ?? "Unscheduled",
                  },
                  { label: "Project", value: order.project },
                  {
                    label: "Description",
                    value: order.description,
                    wide: true,
                  },
                ]}
              />
            </SectionCard>
            <SectionCard title="Assigned Crew">
              {order.crew?.length ? (
                order.crew.map((c) => (
                  <RecordRow key={c.id} title={c.name} subtitle={c.role} />
                ))
              ) : (
                <RecordEmpty
                  message={
                    order.crew
                      ? "No crew assigned yet"
                      : "Crew information unavailable"
                  }
                  icon={<UserRound className="size-5" />}
                />
              )}
            </SectionCard>
          </div>
          <SectionCard title="Documents">
            {order.documents?.length ? (
              order.documents.map((doc) => (
                <RecordRow
                  key={doc.id}
                  title={doc.title}
                  subtitle={doc.number}
                  onOpen={onDocument ? () => onDocument(doc.id) : undefined}
                />
              ))
            ) : (
              <RecordEmpty
                message={
                  order.documents
                    ? "No documents attached"
                    : "Documents unavailable"
                }
              />
            )}
          </SectionCard>
        </>
      ) : (
        <>
          <PageHeader
            title="Work Orders"
            description="Track the status of your service requests"
            breadcrumbs={[]}
            icon={<ClipboardList className="size-4" />}
            onBack={onBack}
          />
          <RecordPanel
            items={items}
            noun="work orders"
            status={(r) => r.status}
            searchText={(r) => [r.number, r.title, r.project].join(" ")}
            columns={[
              {
                key: "order",
                header: "Work Order",
                render: (r) => (
                  <button
                    type="button"
                    className="block cursor-pointer text-left hover:text-primary wt-focus-ring"
                    onClick={() => setSelected(r.id)}
                  >
                    <span className="block font-medium">{r.title}</span>
                    <span className="block font-mono text-xs text-muted-foreground">
                      {r.number}
                    </span>
                  </button>
                ),
              },
              {
                key: "scheduled",
                header: "Scheduled",
                render: (r) => r.scheduled ?? "—",
              },
              {
                key: "priority",
                header: "Priority",
                render: (r) => <RecordBadge status={r.priority} />,
              },
              {
                key: "status",
                header: "Status",
                render: (r) => (
                  <RecordBadge
                    status={r.status}
                    highlighted={[
                      "dispatched",
                      "scheduled",
                      "in_progress",
                    ].includes(r.status.toLowerCase())}
                  />
                ),
              },
            ]}
          />
        </>
      )}
    </div>
  );
}
