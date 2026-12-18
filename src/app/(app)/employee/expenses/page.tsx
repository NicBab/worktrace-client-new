"use client";

import { useState } from "react";
import { ClipboardList, Plus, Wallet } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmployeeExpenses } from "@/features/expenses/components/EmployeeExpenses";
import { ExpenseFormDialog } from "@/features/expenses/components/ExpenseFormDialog";
import { EmployeePurchaseOrders } from "@/features/purchase-orders/components/EmployeePurchaseOrders";
import { PurchaseOrderFormDialog } from "@/features/purchase-orders/components/PurchaseOrderFormDialog";

const tabs = [
  { id: "expenses", label: "Expenses", icon: Wallet },
  { id: "purchase-orders", label: "Purchase Orders", icon: ClipboardList },
] as const;

export default function Page() {
  const [activeTab, setActiveTab] =
    useState<(typeof tabs)[number]["id"]>("expenses");
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="min-w-0 space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">My Expenses</h1>
          <p className="text-sm text-muted-foreground">
            Job costs, receipts and purchase requests.
          </p>
        </div>
        <Button
          className="h-8 shrink-0 gap-2 px-3! py-0! text-xs"
          onClick={() => setDialogOpen(true)}
        >
          <Plus className="size-4" aria-hidden="true" />
          {activeTab === "expenses" ? "New Expense" : "New PO"}
        </Button>
      </header>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Expense views"
      >
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeTab === id}
            onClick={() => setActiveTab(id)}
            className={`flex h-9 items-center gap-2 rounded-lg border px-3 text-sm transition-colors wt-focus-ring ${activeTab === id ? "border-primary/40 bg-primary/10 font-medium text-primary" : "border-border text-muted-foreground hover:bg-accent/50"}`}
          >
            <Icon className="size-4 shrink-0" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      {activeTab === "expenses" ? (
        <EmployeeExpenses />
      ) : (
        <EmployeePurchaseOrders />
      )}
      {dialogOpen &&
        (activeTab === "expenses" ? (
          <ExpenseFormDialog onClose={() => setDialogOpen(false)} />
        ) : (
          <PurchaseOrderFormDialog onClose={() => setDialogOpen(false)} />
        ))}
    </div>
  );
}
