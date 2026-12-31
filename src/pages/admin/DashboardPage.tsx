import { Link } from 'react-router-dom';
import { ArrowRight, History, PackageSearch, Plus, RefreshCw } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { availabilityOf, prettyDateTime } from '@/lib/format';
import { DashboardStats } from '@/components/admin/DashboardStats';
import { AvailabilityPill, EmptyState } from '@/components/ui/primitives';
import { LinkButton } from '@/components/ui/Button';

export function DashboardPage() {
  const { medicines, history, config } = useStore();

  const attention = medicines
    .filter((m) => availabilityOf(m) !== 'in-stock')
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 6);

  // Store-profile completeness: how many key fields are filled.
  const profileFields = [
    config.name,
    config.tagline,
    config.contact.phoneDisplay,
    config.contact.email,
    config.contact.addressLines[0],
    config.pharmacist.name,
    config.pharmacist.registrationNumber,
    config.licence.drugLicenceRetail,
  ];
  const filled = profileFields.filter((f) => f && f.trim().length > 0).length;
  const completion = Math.round((filled / profileFields.length) * 100);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-muted">An overview of your catalogue and store health.</p>
        </div>
        <LinkButton to="/admin/inventory" size="sm">
          <Plus size={16} />
          Add medicine
        </LinkButton>
      </div>

      <DashboardStats />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        {/* Attention list */}
        <section className="rounded-card border border-line bg-surface shadow-soft">
          <header className="flex items-center justify-between border-b border-line px-5 py-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-ink">
              <PackageSearch size={18} className="text-forest" /> Needs attention
            </h2>
            <Link to="/admin/stock" className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:text-emerald2">
              Update stock <ArrowRight size={14} />
            </Link>
          </header>
          {attention.length === 0 ? (
            <div className="p-5">
              <p className="text-sm text-muted">Everything is well stocked. Nothing needs reordering right now.</p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {attention.map((m) => (
                <li key={m.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink">{m.name}</p>
                    <p className="truncate text-xs text-muted">{m.brand} · {m.stock} in stock</p>
                  </div>
                  <AvailabilityPill status={availabilityOf(m)} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Right column: completion + activity */}
        <div className="space-y-5">
          <section className="rounded-card border border-line bg-surface p-5 shadow-soft">
            <h2 className="font-display text-base font-bold text-ink">Store profile</h2>
            <div className="mt-3 flex items-end justify-between">
              <p className="font-display text-3xl font-bold text-ink">{completion}%</p>
              <p className="text-xs text-muted">{filled} of {profileFields.length} fields set</p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sage">
              <div className="h-full rounded-full bg-forest transition-all" style={{ width: `${completion}%` }} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Replace the demo values with verified store details before going live.
            </p>
            <Link to="/admin/settings" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-forest hover:text-emerald2">
              Edit store settings <ArrowRight size={14} />
            </Link>
          </section>

          <section className="rounded-card border border-line bg-surface shadow-soft">
            <header className="flex items-center gap-2 border-b border-line px-5 py-4">
              <History size={17} className="text-forest" />
              <h2 className="font-display text-base font-bold text-ink">Recent activity</h2>
            </header>
            {history.length === 0 ? (
              <div className="p-5">
                <EmptyState
                  title="No stock changes yet"
                  message="Stock updates you make will be logged here with a timestamp."
                  icon={RefreshCw}
                />
              </div>
            ) : (
              <ul className="divide-y divide-line">
                {history.slice(0, 5).map((h) => (
                  <li key={h.id} className="px-5 py-3">
                    <p className="text-sm text-ink">
                      <span className="font-medium">{h.medicineName}</span>{' '}
                      <span className="text-muted">
                        {h.from} → {h.to}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{prettyDateTime(h.at)} · {h.note}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
