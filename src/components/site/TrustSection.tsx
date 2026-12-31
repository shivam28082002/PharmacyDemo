import { BadgeCheck, UserCheck, Building2, RefreshCw } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { prettyDate } from '@/lib/format';

export function TrustSection() {
  const { config, medicines } = useStore();
  const lastStockUpdate = medicines.reduce(
    (acc, m) => (m.lastUpdated > acc ? m.lastUpdated : acc),
    '2000-01-01',
  );

  const items = [
    {
      icon: BadgeCheck,
      label: 'Licensed pharmacy',
      value: config.licence.drugLicenceRetail,
      note: 'Retail drug licence',
      demo: true,
    },
    {
      icon: UserCheck,
      label: 'Registered pharmacist',
      value: config.pharmacist.registrationNumber,
      note: 'On-site every day',
      demo: true,
    },
    {
      icon: Building2,
      label: 'Verified store',
      value: `${config.contact.city}, ${config.contact.state}`,
      note: 'Physical storefront',
      demo: false,
    },
    {
      icon: RefreshCw,
      label: 'Updated stock',
      value: prettyDate(lastStockUpdate),
      note: 'Last inventory update',
      demo: false,
    },
  ];

  return (
    <section className="shell -mt-2 pb-4 pt-10">
      <div className="overflow-hidden rounded-card border border-line bg-surface shadow-soft">
        <div className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((it) => (
            <div key={it.label} className="flex items-start gap-3.5 p-5 lg:p-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-sage text-forest">
                <it.icon size={19} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{it.label}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-ink">
                  <span className="truncate font-medium">{it.value}</span>
                  {it.demo && <span className="demo-tag shrink-0">Demo</span>}
                </p>
                <p className="mt-0.5 text-xs text-muted">{it.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
