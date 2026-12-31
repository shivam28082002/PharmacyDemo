import type { LucideIcon } from 'lucide-react';
import { Package, CheckCircle2, AlertOctagon, CalendarClock } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { availabilityOf, prettyDate } from '@/lib/format';
import { cn } from '@/lib/cn';

interface Stat {
  label: string;
  value: string;
  sub: string;
  icon: LucideIcon;
  tone: 'neutral' | 'good' | 'warn' | 'bad';
}

const toneStyles: Record<Stat['tone'], string> = {
  neutral: 'bg-sage text-forest',
  good: 'bg-emerald2/12 text-forest',
  warn: 'bg-warning/12 text-warning',
  bad: 'bg-danger/12 text-danger',
};

export function DashboardStats() {
  const { medicines } = useStore();

  const total = medicines.length;
  const inStock = medicines.filter((m) => availabilityOf(m) === 'in-stock').length;
  const low = medicines.filter((m) => availabilityOf(m) === 'low-stock').length;
  const out = medicines.filter((m) => availabilityOf(m) === 'out-of-stock').length;
  const lastUpdate = medicines.reduce((acc, m) => (m.lastUpdated > acc ? m.lastUpdated : acc), '2000-01-01');

  const stats: Stat[] = [
    { label: 'Medicine records', value: String(total), sub: 'Total in catalogue', icon: Package, tone: 'neutral' },
    { label: 'In stock', value: String(inStock), sub: `${low} running low`, icon: CheckCircle2, tone: 'good' },
    { label: 'Out of stock', value: String(out), sub: 'Needs reordering', icon: AlertOctagon, tone: out > 0 ? 'bad' : 'good' },
    { label: 'Last stock update', value: prettyDate(lastUpdate), sub: 'Across catalogue', icon: CalendarClock, tone: 'neutral' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-card border border-line bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between">
            <span className={cn('flex h-10 w-10 items-center justify-center rounded-control', toneStyles[s.tone])}>
              <s.icon size={19} />
            </span>
          </div>
          <p className="mt-4 font-display text-2xl font-bold text-ink">{s.value}</p>
          <p className="mt-1 text-sm font-medium text-ink">{s.label}</p>
          <p className="mt-0.5 text-xs text-muted">{s.sub}</p>
        </div>
      ))}
    </div>
  );
}
