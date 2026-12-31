import { Phone, Info } from 'lucide-react';
import type { Medicine } from '@/types';
import { useStore } from '@/context/StoreProvider';
import { availabilityOf, inr, daysAgo } from '@/lib/format';
import { categoryLabel } from '@/data/medicines';
import { AvailabilityPill, RxChip } from '@/components/ui/primitives';

export function MedicineCard({ medicine }: { medicine: Medicine }) {
  const { config } = useStore();
  const status = availabilityOf(medicine);
  const out = status === 'out-of-stock';

  return (
    <article className="group flex flex-col rounded-card border border-line bg-surface p-5 transition-all duration-200 ease-calm hover:border-forest/30 hover:shadow-lift">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-bold leading-tight text-ink">{medicine.name}</h3>
            {medicine.rx && <RxChip />}
          </div>
          <p className="mt-1 text-sm text-muted">{medicine.brand}</p>
        </div>
        <AvailabilityPill status={status} />
      </div>

      <div className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
        <p className="text-muted">
          <span className="text-ink/80">Composition</span>
          <br />
          <span className="font-medium text-ink">{medicine.composition}</span>
        </p>
        <p className="pt-1 text-muted">{medicine.packLabel}</p>
      </div>

      <div className="mt-4 flex items-end justify-between gap-3">
        <div>
          <p className="font-display text-xl font-bold text-ink">{inr(medicine.priceInr)}</p>
          <p className="mt-0.5 text-[0.7rem] text-muted">{categoryLabel(medicine.category)}</p>
        </div>
        <p className="text-[0.7rem] text-muted">Updated {daysAgo(medicine.lastUpdated)}</p>
      </div>

      <div className="mt-4 border-t border-line pt-4">
        {medicine.rx ? (
          <p className="flex items-center gap-2 text-xs text-muted">
            <Info size={14} className="shrink-0 text-forest" />
            Prescription required — bring it to the counter to collect.
          </p>
        ) : out ? (
          <p className="flex items-center gap-2 text-xs text-muted">
            <Info size={14} className="shrink-0 text-warning" />
            Currently out of stock — call to check the next delivery.
          </p>
        ) : (
          <a
            href={
              config.contact.whatsapp
                ? `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(
                    `Hi ${config.shortName}, do you have ${medicine.name} (${medicine.packLabel}) available to reserve?`,
                  )}`
                : `tel:${config.contact.phoneHref}`
            }
            target={config.contact.whatsapp ? '_blank' : undefined}
            rel={config.contact.whatsapp ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-emerald2"
          >
            <Phone size={15} />
            Reserve by call
          </a>
        )}
      </div>
    </article>
  );
}
