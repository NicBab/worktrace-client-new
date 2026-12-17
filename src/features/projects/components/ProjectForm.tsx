"use client";
import { Plus, X, Pencil } from "lucide-react";
import {
  field,
  primary,
  outline,
  statuses,
  type Project,
} from "../projects.types";
import type { Customer } from "@/features/customers/customer.types";
export function ProjectForm({
  project,
  customers,
  onClose,
  onSave,
}: {
  project?: Project;
  customers: Customer[];
  onClose: () => void;
  onSave: (p: Project) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/60 p-4">
      <form
        style={{
          width: "100%",
          maxWidth: "640px",
          minWidth: 0,
          boxSizing: "border-box",
        }}
        role="dialog"
        aria-modal="true"
        aria-label={project ? "Edit Project" : "New Project"}
        className="box-border w-full min-w-0 max-w-[640px] max-h-[calc(100dvh-2rem)] shrink-0 overflow-x-hidden overflow-y-auto rounded-xl border border-border bg-background p-4 sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          const get = (k: string) => String(f.get(k) ?? "");
          const customerId = get("customerId");
          onSave({
            id: project?.id ?? crypto.randomUUID(),
            projectNumber: project?.projectNumber ?? "",
            name: get("name"),
            customerId,
            customerName:
              customers.find((c) => c.id === customerId)?.name ??
              project?.customerName ??
              "",
            description: get("description"),
            status: get("status") as Project["status"],
            defaultPriority: get("defaultPriority"),
            projectManagerName: get("projectManagerName"),
            fieldSupervisorName: get("fieldSupervisorName"),
            plannedStartAt: get("plannedStartAt"),
            plannedEndAt: get("plannedEndAt"),
            contractValue: Number(get("contractValue")),
            customerPoNumber: get("customerPoNumber"),
            scope: get("scope"),
            defaultWorkInstructions: get("defaultWorkInstructions"),
            siteSafetyNotes: get("siteSafetyNotes"),
            progressPercent: project?.progressPercent ?? 0,
          });
        }}
      >
        <header className="mb-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              {project ? (
                <Pencil className="size-4" />
              ) : (
                <Plus className="size-4" />
              )}
              {project ? "Edit Project" : "New Project"}
            </h2>
            <button type="button" aria-label="Close" onClick={onClose}>
              <X className="size-4 text-muted-foreground" />
            </button>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {project
              ? "Update project information."
              : "Create a new project to group related work orders, schedules, and costs."}
          </p>
        </header>
        <div
          className="grid min-w-0 grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2"
          style={{
            rowGap: "20px",
            columnGap: "16px",
          }}
        >
          <label className="min-w-0 space-y-1.5 text-sm">
            Project Name *
            <input
              required
              name="name"
              defaultValue={project?.name}
              placeholder="e.g. Downtown Office Renovation"
              className={field}
            />
          </label>
          <label className="min-w-0 space-y-1.5 text-sm">
            Customer *
            <select
              required
              name="customerId"
              defaultValue={project?.customerId ?? ""}
              className={field}
            >
              <option value="">Select customer...</option>
              {project &&
                !customers.some((c) => c.id === project.customerId) && (
                  <option value={project.customerId}>
                    {project.customerName}
                  </option>
                )}
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1.5 text-sm sm:col-span-2">
            Description
            <textarea
              name="description"
              defaultValue={project?.description}
              placeholder="Brief project description"
              className={`${field} h-auto py-2`}
              rows={3}
            />
          </label>
          <label className="min-w-0 space-y-1.5 text-sm">
            Status
            <select
              name="status"
              defaultValue={project?.status ?? "draft"}
              className={field}
            >
              {Object.entries(statuses).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0 space-y-1.5 text-sm">
            Default Priority
            <select
              name="defaultPriority"
              defaultValue={project?.defaultPriority ?? "normal"}
              className={field}
            >
              {["Low", "Normal", "High", "Urgent", "Emergency"].map((v) => (
                <option key={v} value={v.toLowerCase()}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          {(
            [
              { key: "projectManagerName", label: "Project Manager" },
              { key: "fieldSupervisorName", label: "Field Supervisor" },
              { key: "plannedStartAt", label: "Planned Start", type: "date" },
              { key: "plannedEndAt", label: "Planned End", type: "date" },
              {
                key: "contractValue",
                label: "Contract Value",
                type: "number",
                placeholder: "0.00",
              },
              {
                key: "customerPoNumber",
                label: "Customer PO #",
                placeholder: "PO number",
              },
            ] as const
          ).map((f) => (
            <label key={f.key} className="min-w-0 space-y-1.5 text-sm">
              {f.label}
              <input
                name={f.key}
                type={"type" in f ? f.type : "text"}
                placeholder={"placeholder" in f ? f.placeholder : undefined}
                defaultValue={project?.[f.key]}
                min={f.key === "contractValue" ? 0 : undefined}
                step={f.key === "contractValue" ? "0.01" : undefined}
                className={field}
              />
            </label>
          ))}
          {(
            [
              { key: "scope", label: "Scope" },
              {
                key: "defaultWorkInstructions",
                label: "Default Work Instructions",
              },
              { key: "siteSafetyNotes", label: "Site Safety Notes" },
            ] as const
          ).map((f) => (
            <label key={f.key} className="space-y-1.5 text-sm sm:col-span-2">
              {f.label}
              <textarea
                name={f.key}
                defaultValue={project?.[f.key]}
                rows={3}
                className={`${field} h-auto py-2`}
              />
            </label>
          ))}
        </div>
        <footer className="mt-4 flex justify-end gap-2">
          <button type="button" className={outline} onClick={onClose}>
            Cancel
          </button>
          <button className={primary}>
            {project ? "Save Changes" : "Create Project"}
          </button>
        </footer>
      </form>
    </div>
  );
}
