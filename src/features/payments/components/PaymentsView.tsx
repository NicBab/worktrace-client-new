"use client";
import { CreditCard } from "lucide-react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import type { PaymentRecord } from "../payments.types";
import { PaymentsTable } from "./PaymentsTable";

export function PaymentsView({
  records,
  preview = false,
}: {
  records?: readonly PaymentRecord[];
  preview?: boolean;
}) {
  const router = useRouter();
  return (
    <section className="space-y-5">
      <PageHeader
        title="Payments"
        description="Track customer payments and allocate them to invoices."
        breadcrumbs={[]}
        icon={<CreditCard className="size-4" />}
      />
      {preview && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <PaymentsTable
        records={records}
        onOpen={
          records
            ? (record) =>
                router.push(
                  `/financial/payments/${encodeURIComponent(record.id)}`,
                )
            : undefined
        }
      />
    </section>
  );
}
