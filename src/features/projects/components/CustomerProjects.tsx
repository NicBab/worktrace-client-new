"use client";
import { useState } from "react";
import { FolderKanban } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import {
  RecordPanel,
  RecordBadge,
  RecordFields,
  RecordEmpty,
  RecordRow,
} from "@/components/ui/RecordPanel";
import type { CustomerProject } from "../customer-projects.types";
export function CustomerProjects({
  items,
  onBack,
  onWorkOrder,
}: {
  items?: readonly CustomerProject[];
  onBack?: () => void;
  onWorkOrder?: (id: string) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const project = items?.find((x) => x.id === selected);
  return (
    <div className="max-w-5xl space-y-4">
      {project ? (
        <>
          <PageHeader
            title={project.title}
            description={project.number}
            breadcrumbs={["Projects", project.number]}
            icon={<FolderKanban className="size-4" />}
            actions={<RecordBadge status={project.status} />}
            onBack={() => setSelected(null)}
          />
          <SectionCard title="Project Details">
            <RecordFields
              fields={[
                {
                  label: "Status",
                  value: <RecordBadge status={project.status} />,
                },
                { label: "Start Date", value: project.startDate },
                { label: "End Date", value: project.endDate },
                { label: "Customer", value: project.customer },
                {
                  label: "Description",
                  value: project.description,
                  wide: true,
                },
              ]}
            />
          </SectionCard>
          <SectionCard
            title={`Work Orders (${project.workOrders?.length ?? "—"})`}
          >
            {project.workOrders?.length ? (
              project.workOrders.map((r) => (
                <RecordRow
                  key={r.id}
                  title={r.title}
                  subtitle={r.number}
                  aside={<RecordBadge status={r.status} />}
                  onOpen={onWorkOrder ? () => onWorkOrder(r.id) : undefined}
                />
              ))
            ) : (
              <RecordEmpty
                message={
                  project.workOrders
                    ? "No work orders in this project"
                    : "Work orders unavailable"
                }
                icon={<FolderKanban className="size-5" />}
              />
            )}
          </SectionCard>
        </>
      ) : (
        <>
          <PageHeader
            title="Projects"
            description="View your project portfolio"
            breadcrumbs={[]}
            icon={<FolderKanban className="size-4" />}
            onBack={onBack}
          />
          <RecordPanel
            items={items}
            noun="projects"
            searchText={(r) => [r.title, r.number, r.status].join(" ")}
            renderRow={(r) => (
              <RecordRow
                key={r.id}
                title={r.title}
                subtitle={r.number + " · " + (r.startDate ?? "—")}
                aside={<RecordBadge status={r.status} />}
                onOpen={() => setSelected(r.id)}
              />
            )}
          />
        </>
      )}
    </div>
  );
}
