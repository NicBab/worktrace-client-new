"use client";

import { useState } from "react";
import { Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState, SectionCard } from "@/components/ui/WorkspaceTable";
import { useAppSelector } from "@/store/hooks";
import type { CrewDraft, CrewRecord, CrewWorkspaceData } from "../crews.types";
import { CrewCard } from "./CrewCard";
import { CrewFormDialog } from "./CrewFormDialog";
import { CrewMetrics } from "./CrewMetrics";

type CrewDialog = { mode: "new" } | { mode: "edit"; crew: CrewRecord };

export function CrewsView({
  previewData,
}: {
  previewData?: CrewWorkspaceData;
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );

  return (
    <CrewBoard
      key={JSON.stringify([organizationId, locationId])}
      previewData={organizationId ? previewData : undefined}
    />
  );
}

function CrewBoard({ previewData }: { previewData?: CrewWorkspaceData }) {
  const [crews, setCrews] = useState(previewData?.crews);
  const [dialog, setDialog] = useState<CrewDialog | null>(null);

  function applyPreviewDraft(draft: CrewDraft) {
    if (!previewData || !dialog) return;
    // Only update this development preview; never imply an API write.
    if (dialog.mode === "edit") {
      const current = dialog.crew;
      setCrews((previous) =>
        previous?.map((crew) =>
          crew.id === current.id ? { ...current, ...draft } : crew,
        ),
      );
    } else {
      const record: CrewRecord = {
        ...draft,
        id: `preview-crew-${crypto.randomUUID()}`,
        scheduledToday: 0,
      };
      setCrews((previous) => [...(previous ?? []), record]);
    }
    setDialog(null);
  }

  return (
    <section className="space-y-6">
      <PageHeader
        breadcrumbs={["Administration", "Crews"]}
        title="Crews"
        description="Reusable operational teams with supervisors, foremen, and technicians."
        icon={<Users className="size-4" />}
        actions={
          <Button
            className="h-8 gap-1.5 px-3 text-xs"
            disabled={!previewData}
            title={!previewData ? "Crew API is not connected yet" : undefined}
            onClick={() => setDialog({ mode: "new" })}
          >
            <Plus className="size-3.5" aria-hidden="true" /> New Crew
          </Button>
        }
      />
      {previewData && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only. Changes are temporary and
          reset when leaving this page.
        </p>
      )}
      <CrewMetrics crews={crews} openWorkOrders={previewData?.openWorkOrders} />
      {previewData && crews?.length ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {crews.map((crew) => (
            <CrewCard
              key={crew.id}
              crew={crew}
              teamMembers={previewData.teamMembers}
              onEdit={() => setDialog({ mode: "edit", crew })}
            />
          ))}
        </div>
      ) : (
        <SectionCard>
          <EmptyState
            icon={Users}
            title={previewData ? "No crews" : "Crew data is not connected yet."}
            description={
              previewData
                ? "Create a crew to start assigning work."
                : "Crew records will appear here after the crew API is connected."
            }
          />
        </SectionCard>
      )}
      {previewData && dialog && (
        <CrewFormDialog
          crew={dialog.mode === "edit" ? dialog.crew : undefined}
          members={previewData.teamMembers}
          sites={previewData.sites}
          onClose={() => setDialog(null)}
          onSubmit={applyPreviewDraft}
        />
      )}
    </section>
  );
}
