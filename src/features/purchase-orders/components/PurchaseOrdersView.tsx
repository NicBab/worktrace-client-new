"use client";

import { useRouter } from "next/navigation";
import { ClipboardList, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { PurchaseOrderRecord } from "../purchase-orders.types";
import { PurchaseOrderMetrics } from "./PurchaseOrderMetrics";
import { PurchaseOrderTable } from "./PurchaseOrderTable";

export function PurchaseOrdersView({ orders, toReorderCount, preview = false }: {
  orders?: readonly PurchaseOrderRecord[];
  toReorderCount?: number;
  preview?: boolean;
}) {
  const router = useRouter();
  return (
    <section className="space-y-6">
      <PageHeader
        title="Purchase Orders"
        description="Create, approve, and track purchase orders with partial receiving support."
        breadcrumbs={[]}
        icon={<ClipboardList className="size-4" />}
        actions={<Button
          className="gap-2 text-sm"
          disabled={!preview}
          onClick={() => router.push("/purchase-orders/new")}
        ><Plus className="size-4" /> New PO</Button>}
      />
      {preview && <p className="text-xs text-muted-foreground" role="status">Development preview · sample records only. Changes are not saved.</p>}
      <PurchaseOrderMetrics orders={orders} toReorderCount={toReorderCount} />
      <PurchaseOrderTable
        orders={orders}
        onOpen={preview ? (order) => router.push(`/purchase-orders/${encodeURIComponent(order.id)}`) : undefined}
      />
    </section>
  );
}
