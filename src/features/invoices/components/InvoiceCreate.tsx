"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Receipt, Save, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline } from "@/components/ui/RecordPanel";
import { validateInvoiceDraft } from "../invoices.utils";
import { InvoiceHeaderFields } from "./InvoiceHeaderFields";
import { InvoiceMessageFields } from "./InvoiceMessageFields";

export function InvoiceCreate({
  preview = false,
  initialDate = "",
}: {
  preview?: boolean;
  initialDate?: string;
}) {
  const router = useRouter();
  const [notice, setNotice] = useState("");
  return (
    <section className="space-y-5">
      <PageHeader
        title="New Invoice"
        description="Create a draft invoice for review."
        icon={<Receipt className="size-4" />}
        breadcrumbs={[]}
        onBack={() => router.push("/financial/invoices")}
      />
      <p role="status" className="text-xs text-muted-foreground">
        {preview
          ? "Development preview · sample records only. Changes are not saved."
          : "Invoice data is not connected yet."}
      </p>
      <form
        className="space-y-4"
        onChange={() => setNotice("")}
        onSubmit={(event) => {
          event.preventDefault();
          if (!preview) return;
          const error = validateInvoiceDraft(new FormData(event.currentTarget));
          setNotice(
            error ?? "Development preview — no invoice has been created.",
          );
        }}
      >
        <InvoiceHeaderFields disabled={!preview} initialDate={initialDate} />
        <InvoiceMessageFields disabled={!preview} />
        {notice && (
          <p role="status" className="text-right text-xs text-muted-foreground">
            {notice}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <Link href="/financial/invoices" className={recordOutline}>
            <X className="size-4" /> Cancel
          </Link>
          <Button type="submit" className="gap-2 text-sm" disabled={!preview}>
            <Save className="size-4" /> Create Invoice
          </Button>
        </footer>
      </form>
    </section>
  );
}
