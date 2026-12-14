export function formatDateRange(start: string, end: string | null): string {
  return `${start} — ${end ?? "Now"}`;
}
