// src/utils/date.ts
export function formatDate(date: Date | string): string {
  return new Date(date)
    .toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
    .replace(/\//g, '.');
}

export function getTimestamp(dateVal: unknown): number {
  if (!dateVal) return 0;

  const normalized = typeof dateVal === 'string' ? dateVal.replace(/-/g, '/') : dateVal;

  const time = new Date(normalized as string | number | Date).valueOf();

  return Number.isNaN(time) ? 0 : time;
}
