import type { Availability, Medicine } from '@/types';

/** Indian rupee formatting without a heavy i18n dependency. */
export function inr(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function availabilityOf(m: Medicine): Availability {
  if (m.stock <= 0) return 'out-of-stock';
  if (m.stock <= m.reorderLevel) return 'low-stock';
  return 'in-stock';
}

export const availabilityLabel: Record<Availability, string> = {
  'in-stock': 'In stock',
  'low-stock': 'Low stock',
  'out-of-stock': 'Out of stock',
};

/** Human date from an ISO (YYYY-MM-DD or full ISO) string. */
export function prettyDate(iso: string): string {
  const d = new Date(iso.length <= 10 ? `${iso}T00:00:00` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function prettyDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/** Relative-ish freshness label for "last updated N days ago". */
export function daysAgo(iso: string): string {
  const then = new Date(iso.length <= 10 ? `${iso}T00:00:00` : iso).getTime();
  if (Number.isNaN(then)) return iso;
  const diff = Math.floor((Date.now() - then) / 86_400_000);
  if (diff <= 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  if (diff < 7) return `${diff} days ago`;
  if (diff < 30) return `${Math.floor(diff / 7)} wk ago`;
  return prettyDate(iso);
}
