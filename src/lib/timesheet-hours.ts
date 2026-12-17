export const hourFields = [
  "Regular",
  "Overtime",
  "Double time",
  "Travel",
  "Breaks",
  "PTO",
  "Commission",
] as const;
export function totals(entries: readonly { hours: readonly number[] }[]) {
  return hourFields.map((_, i) =>
    entries.reduce((s, e) => s + (e.hours[i] || 0), 0),
  );
}
export function paid(t: number[]) {
  return [0, 1, 2, 3, 5].reduce((s, i) => s + t[i], 0);
}
