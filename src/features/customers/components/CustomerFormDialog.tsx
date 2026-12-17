"use client";
import { useState, useRef, useEffect, type FormEvent } from "react";
import { Plus, Pencil, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";
import { employeeError } from "@/features/employees/employee.utils";
import { useSaveCustomerMutation } from "@/store/api/customersApi";
import type { Customer, CustomerInput } from "../customer.types";
import {
  customerTypes,
  customerStatuses,
  industries,
  label,
} from "../customer.config";

export function CustomerFormDialog({
  organizationId,
  customer,
  close,
}: {
  organizationId: string;
  customer?: Customer;
  close: () => void;
}) {
  const [form, setForm] = useState<CustomerInput>(() => ({
    name: customer?.name ?? "",
    customerTypeName: customer?.customerTypeName ?? "Commercial",
    status: customer?.status ?? "prospect",
    defaultPriority: customer?.defaultPriority ?? "normal",
    country: customer?.country ?? "US",
    email: customer?.email ?? null,
    phone: customer?.phone ?? null,
    legalName: customer?.legalName ?? null,
    customerNumber: customer?.customerNumber ?? null,
    industry: customer?.industry ?? null,
    website: customer?.website ?? null,
    billingEmail: customer?.billingEmail ?? null,
    dispatchEmail: customer?.dispatchEmail ?? null,
    addressLine1: customer?.addressLine1 ?? null,
    addressLine2: customer?.addressLine2 ?? null,
    city: customer?.city ?? null,
    stateRegion: customer?.stateRegion ?? null,
    postalCode: customer?.postalCode ?? null,
    preferredServiceWindow: customer?.preferredServiceWindow ?? null,
    operationalInstructions: customer?.operationalInstructions ?? null,
    siteAccessNotes: customer?.siteAccessNotes ?? null,
    safetyRequirementsSummary: customer?.safetyRequirementsSummary ?? null,
    purchaseOrderRequired: customer?.purchaseOrderRequired ?? false,
    customerSignatureRequired: customer?.customerSignatureRequired ?? false,
  }));
  const [save, { isLoading }] = useSaveCustomerMutation();
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  function set<K extends keyof CustomerInput>(key: K, value: CustomerInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  function field(
    key: keyof CustomerInput,
    title: string,
    type = "text",
    placeholder = "",
  ) {
    return (
      <label className="grid gap-1.5 text-xs">
        {title}
        <input
          className={compactField + " !h-9 w-full"}
          type={type}
          placeholder={placeholder}
          value={String(form[key] ?? "")}
          onChange={(e) => set(key, e.target.value)}
        />
      </label>
    );
  }
  function select<
    K extends "customerTypeName" | "status" | "defaultPriority" | "industry",
  >(key: K, title: string, options: readonly string[]) {
    return (
      <label className="grid gap-1.5 text-xs">
        {title}
        <select
          className={compactField + " !h-9 w-full cursor-pointer"}
          value={form[key] ?? ""}
          onChange={(e) => set(key, e.target.value as CustomerInput[K])}
        >
          {key === "industry" && <option value="">Select industry</option>}
          {options.map((v) => (
            <option key={v} value={v}>
              {label(v)}
            </option>
          ))}
        </select>
      </label>
    );
  }
  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) {
      setError("Customer name is required.");
      return;
    }
    const input = { ...form };
    for (const k of [
      "email",
      "billingEmail",
      "dispatchEmail",
      "phone",
    ] as const)
      input[k] = input[k]?.trim() || null;
    try {
      await save({ organizationId, id: customer?.id, input }).unwrap();
      close();
    } catch (e) {
      setError(employeeError(e));
    }
  }
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        if (!isLoading) close();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-background p-6 text-foreground shadow-xl backdrop:bg-black/80"
    >
      <div className="flex justify-between">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          {customer ? (
            <Pencil className="size-4" />
          ) : (
            <Plus className="size-4" />
          )}
          {customer ? "Edit Customer" : "New Customer"}
        </h2>
        <button
          type="button"
          aria-label="Close"
          disabled={isLoading}
          className="cursor-pointer"
          onClick={close}
        >
          <X className="size-4" />
        </button>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {customer
          ? "Update customer information."
          : "Create a new customer account."}
      </p>
      <form onSubmit={submit}>
        <div className="mt-5 grid gap-x-4 gap-y-4 sm:grid-cols-2">
          <h3 className="sm:col-span-2 border-b border-border pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Company
          </h3>
          {field("name", "Customer name *")}
          {field("legalName", "Legal name")}
          {field(
            "customerNumber",
            "Customer number",
            "text",
            "Auto-assigned if blank",
          )}
          {select("customerTypeName", "Customer type", customerTypes)}
          {select("industry", "Industry", industries)}
          {field("website", "Website")}
          {select("status", "Account status", customerStatuses)}
          <h3 className="sm:col-span-2 mt-3 border-b border-border pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Contact
          </h3>
          {field("phone", "Main phone")}
          {field("email", "Main email", "email")}
          {field("billingEmail", "Billing email", "email")}
          {field("dispatchEmail", "Dispatch email", "email")}
          <h3 className="sm:col-span-2 mt-3 border-b border-border pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Address
          </h3>
          <div className="sm:col-span-2">
            {field("addressLine1", "Address line 1")}
          </div>
          <div className="sm:col-span-2">
            {field("addressLine2", "Address line 2")}
          </div>
          <div className="sm:col-span-2 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {field("city", "City")}
            {field("stateRegion", "State")}
            {field("postalCode", "Postal code")}
            {field("country", "Country")}
          </div>
          <h3 className="sm:col-span-2 mt-3 border-b border-border pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Operational
          </h3>
          {select("defaultPriority", "Default priority", [
            "low",
            "normal",
            "high",
            "urgent",
            "emergency",
          ])}
          {field(
            "preferredServiceWindow",
            "Preferred service window",
            "text",
            "e.g. 8 AM – 4 PM weekdays",
          )}
          {(
            [
              ["operationalInstructions", "Operational instructions"],
              ["siteAccessNotes", "Site access notes"],
              ["safetyRequirementsSummary", "Safety requirements summary"],
            ] as const
          ).map(([k, title]) => (
            <label key={k} className="sm:col-span-2 grid gap-1.5 text-xs">
              {title}
              <textarea
                rows={2}
                className="min-h-[68px] rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form[k] ?? ""}
                onChange={(e) => set(k, e.target.value)}
              />
            </label>
          ))}
          {(
            [
              ["purchaseOrderRequired", "Purchase order required"],
              ["customerSignatureRequired", "Customer signature required"],
            ] as const
          ).map(([k, title]) => (
            <label
              key={k}
              className="sm:col-span-2 flex items-center justify-between rounded-lg border border-border p-3 text-sm"
            >
              <span>
                {title}
                <span className="block text-xs text-muted-foreground">
                  {k === "purchaseOrderRequired"
                    ? "Require a PO number on work orders."
                    : "Require customer signature on completion."}
                </span>
              </span>
              <input
                type="checkbox"
                className="peer sr-only"
                checked={form[k]}
                onChange={(e) => set(k, e.target.checked)}
              />
              <span className="relative h-5 w-9 shrink-0 rounded-full bg-muted peer-checked:bg-primary peer-focus-visible:ring-2 after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-background after:transition-transform peer-checked:after:translate-x-4" />
            </label>
          ))}
        </div>
        {error && (
          <p role="alert" className="mt-3 text-destructive text-sm">
            {error}
          </p>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <Button
            type="button"
            className="border border-border !bg-transparent !text-foreground"
            onClick={close}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading
              ? "Saving…"
              : customer
                ? "Save changes"
                : "Create customer"}
          </Button>
        </div>
      </form>
    </dialog>
  );
}
