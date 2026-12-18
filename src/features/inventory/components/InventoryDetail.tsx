"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRightLeft,
  Barcode,
  ClipboardCheck,
  Download,
  FileText,
  History,
  Layers,
  Minus,
  Package,
  Pencil,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { downloadCsv } from "@/lib/download-csv";
import type { InventoryItemDetail } from "../inventory.types";
import { InventoryItemMetrics } from "./InventoryMetrics";
import {
  getItemInformation,
  InventoryItemInformation,
} from "./InventoryItemInformation";
import { InventoryHistory } from "./InventoryHistory";
import { InventoryLots, InventorySerials } from "./InventoryTracking";
import { getStockStatus } from "./InventoryStatusBadge";

const detailTabs = [
  { key: "details", label: "Details", icon: FileText },
  { key: "transactions", label: "Transaction History", icon: History },
  { key: "lots", label: "Lots", icon: Layers },
  { key: "serials", label: "Serials", icon: Barcode },
] as const;

type DetailTab = (typeof detailTabs)[number]["key"];

const transactionActions = [
  { label: "Receive", icon: Plus },
  { label: "Issue", icon: Minus },
  { label: "Transfer", icon: ArrowRightLeft },
  { label: "Adjust / Count", icon: ClipboardCheck },
];

export function InventoryDetail({
  detail,
  preview = false,
}: {
  detail?: InventoryItemDetail;
  preview?: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<DetailTab>("details");

  if (!detail) {
    return (
      <section className="space-y-6">
        <PageHeader
          title="Inventory"
          description="Item details"
          breadcrumbs={["Inventory"]}
          icon={<Package className="size-4" />}
          onBack={() => router.push("/inventory")}
        />
        <div className="wt-surface">
          <RecordEmpty
            icon={<Package className="size-5" />}
            message={
              preview ? "Item not found" : "Inventory data is not connected yet"
            }
          />
        </div>
      </section>
    );
  }

  const { item, transactions, lots, serials } = detail;
  const tabs = detailTabs.filter(
    ({ key }) =>
      (key !== "lots" || item.trackLot) &&
      (key !== "serials" || item.trackSerial),
  );
  const activeTab = tabs.some(({ key }) => key === tab) ? tab : "details";

  return (
    <section className="space-y-6">
      <PageHeader
        title={item.name}
        description={item.itemNumber}
        breadcrumbs={["Inventory", item.itemNumber]}
        icon={<Package className="size-4" />}
        onBack={() => router.push("/inventory")}
        actions={
          <>
            <button
              type="button"
              className={recordOutline}
              onClick={() =>
                downloadCsv(`${item.itemNumber}.csv`, [
                  ["Field", "Value"],
                  ["Name", item.name],
                  ...getItemInformation(item),
                  ["On Hand", item.onHand],
                  ["Allocated", item.allocated],
                  ["Reserved", item.reserved],
                  ["Available", item.available],
                  ["Status", getStockStatus(item)],
                  ["ABC", item.abcClassification],
                ])
              }
            >
              <Download className="size-4" />
              Export
            </button>
            <button
              type="button"
              className={recordOutline}
              disabled
              title="Edit item form is not connected yet"
            >
              <Pencil className="size-4" />
              Edit
            </button>
          </>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample record only. Changes are not saved.
        </p>
      )}
      <InventoryItemMetrics item={item} />
      {item.trackQuantity && (
        <div className="flex flex-wrap gap-2">
          {transactionActions.map(({ label, icon: Icon }, index) =>
            index === 0 ? (
              <Button
                key={label}
                className="gap-2 text-sm"
                disabled
                title="Inventory transaction forms are not connected yet"
              >
                <Icon className="size-4" />
                {label}
              </Button>
            ) : (
              <button
                type="button"
                key={label}
                className={recordOutline}
                disabled
                title="Inventory transaction forms are not connected yet"
              >
                <Icon className="size-4" />
                {label}
              </button>
            ),
          )}
        </div>
      )}
      <div className="space-y-3">
        <SectionTabs
          tabs={tabs}
          value={activeTab}
          onChange={setTab}
          label="Inventory item views"
        />
        {activeTab === "details" && <InventoryItemInformation item={item} />}
        {activeTab === "transactions" && (
          <InventoryHistory transactions={transactions} />
        )}
        {activeTab === "lots" && <InventoryLots lots={lots} />}
        {activeTab === "serials" && <InventorySerials serials={serials} />}
      </div>
    </section>
  );
}
