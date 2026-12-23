import type { OrganizationNumberingRecord } from "./document-numbering.types";

export function createCustomNumberingRecord(): OrganizationNumberingRecord {
  return {
    type: `custom:${crypto.randomUUID()}`,
    label: "",
    isCustom: true,
    allowEmployeeOverride: true,
    convention: {
      template: "{prefix}-{seq}",
      prefix: "DOC",
      typeCode: "",
      initials: "",
      suffix: "",
      startAt: 1,
      next: 1,
      digits: 5,
      autoSequence: true,
      annualReset: false,
    },
  };
}
export function isCustomDocument(record: OrganizationNumberingRecord) {
  return record.type.startsWith("custom:");
}
export function isUniqueDocumentName(
  name: string,
  reserved: readonly string[],
) {
  const normalized = name.trim().toLocaleLowerCase();
  return (
    normalized.length > 0 &&
    name.trim().length <= 80 &&
    !reserved.some((value) => value.trim().toLocaleLowerCase() === normalized)
  );
}
