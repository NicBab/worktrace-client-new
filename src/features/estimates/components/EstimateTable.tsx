import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";

export type EstimateColumn<T> = ExportableColumn<T> & {
  exportValue: (row: T) => string | number;
};
export const EstimateTable = ExportableTable;
