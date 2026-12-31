import { useState } from 'react';
import { History, TrendingUp, TrendingDown, AlertOctagon } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { availabilityOf, prettyDateTime } from '@/lib/format';
import { StockUpdateForm } from '@/components/admin/StockUpdateForm';
import { EmptyState } from '@/components/ui/primitives';

export function StockPage() {
  const { medicines, history } = useStore();
  const [preset, setPreset] = useState<string | null>(null);

  const restock = medicines
    .filter((m) => availabilityOf(m) !== 'in-stock')
    .sort((a, b) => a.stock - b.stock);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Stock updates</h1>
        <p className="mt-1 text-sm text-muted">
          Keep availability accurate — update counts after your weekly stock check or a new delivery.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
        {/* Update form */}
        <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <h2 className="font-display text-base font-bold text-ink">Update a medicine</h2>
          <p className="mt-1 mb-5 text-sm text-muted">Pick an item, set the quantity on hand, and save.</p>
          <StockUpdateForm presetId={preset} />
        </section>

        <div className="space-y-5">
          {/* Needs restock quick-pick */}
          <section className="rounded-card border border-line bg-surface shadow-soft">
            <header className="flex items-center gap-2 border-b border-line px-5 py-4">
              <AlertOctagon size={17} className="text-warning" />
              <h2 className="font-display text-base font-bold text-ink">Needs restock</h2>
            </header>
            {restock.length === 0 ? (
              <p className="px-5 py-5 text-sm text-muted">All items are above their reorder level.</p>
            ) : (
              <ul className="max-h-56 divide-y divide-line overflow-y-auto">
                {restock.map((m) => (
                  <li key={m.id}>
                    <button
                      onClick={() => setPreset(m.id)}
                      className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-sage/30"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-ink">{m.name}</p>
                        <p className="text-xs text-muted">{m.stock} in stock · min {m.reorderLevel}</p>
                      </div>
                      <span className="shrink-0 text-xs font-medium text-forest">Update →</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* History */}
          <section className="rounded-card border border-line bg-surface shadow-soft">
            <header className="flex items-center gap-2 border-b border-line px-5 py-4">
              <History size={17} className="text-forest" />
              <h2 className="font-display text-base font-bold text-ink">Stock change history</h2>
            </header>
            {history.length === 0 ? (
              <div className="p-5">
                <EmptyState title="No changes logged yet" message="Every stock update is recorded here with a timestamp and note." icon={History} />
              </div>
            ) : (
              <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                {history.map((h) => {
                  const up = h.to >= h.from;
                  return (
                    <li key={h.id} className="flex items-start gap-3 px-5 py-3.5">
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${up ? 'bg-emerald2/12 text-forest' : 'bg-warning/12 text-warning'}`}>
                        {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm text-ink">
                          <span className="font-medium">{h.medicineName}</span>{' '}
                          <span className="text-muted">{h.from} → {h.to}</span>
                        </p>
                        <p className="mt-0.5 text-xs text-muted">{prettyDateTime(h.at)} · {h.note}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
