import { Pencil, Trash2 } from 'lucide-react';
import type { Medicine } from '@/types';
import { availabilityOf, inr, daysAgo } from '@/lib/format';
import { categoryLabel } from '@/data/medicines';
import { AvailabilityPill, RxChip } from '@/components/ui/primitives';

export function InventoryTable({
  rows,
  onEdit,
  onDelete,
}: {
  rows: Medicine[];
  onEdit: (m: Medicine) => void;
  onDelete: (m: Medicine) => void;
}) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-card border border-line bg-surface shadow-soft md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line bg-warm/60 text-xs font-semibold text-muted">
              <th className="px-5 py-3.5">Medicine</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5 text-right">Price</th>
              <th className="px-4 py-3.5 text-right">Stock</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Updated</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((m) => (
              <tr key={m.id} className="transition-colors hover:bg-sage/25">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink">{m.name}</span>
                    {m.rx && <RxChip />}
                  </div>
                  <p className="text-xs text-muted">{m.brand} · {m.packLabel}</p>
                </td>
                <td className="px-4 py-3.5 text-muted">{categoryLabel(m.category)}</td>
                <td className="px-4 py-3.5 text-right font-medium text-ink">{inr(m.priceInr)}</td>
                <td className="px-4 py-3.5 text-right">
                  <span className="font-medium text-ink">{m.stock}</span>
                  <span className="block text-[0.7rem] text-muted">min {m.reorderLevel}</span>
                </td>
                <td className="px-4 py-3.5">
                  <AvailabilityPill status={availabilityOf(m)} />
                </td>
                <td className="px-4 py-3.5 text-xs text-muted">{daysAgo(m.lastUpdated)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-1">
                    <IconButton label={`Edit ${m.name}`} onClick={() => onEdit(m)}>
                      <Pencil size={16} />
                    </IconButton>
                    <IconButton label={`Delete ${m.name}`} danger onClick={() => onDelete(m)}>
                      <Trash2 size={16} />
                    </IconButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-3 md:hidden">
        {rows.map((m) => (
          <div key={m.id} className="rounded-card border border-line bg-surface p-4 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-ink">{m.name}</p>
                  {m.rx && <RxChip />}
                </div>
                <p className="mt-0.5 text-xs text-muted">{m.brand} · {categoryLabel(m.category)}</p>
              </div>
              <AvailabilityPill status={availabilityOf(m)} />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
              <span className="text-ink">{inr(m.priceInr)}</span>
              <span className="text-muted">Stock: {m.stock} (min {m.reorderLevel})</span>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => onEdit(m)}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-control border border-line py-2 text-sm font-medium text-ink hover:bg-sage/50"
              >
                <Pencil size={15} /> Edit
              </button>
              <button
                onClick={() => onDelete(m)}
                className="flex items-center justify-center gap-1.5 rounded-control border border-danger/30 px-4 py-2 text-sm font-medium text-danger hover:bg-danger/10"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function IconButton({
  children,
  label,
  onClick,
  danger,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-8 w-8 items-center justify-center rounded-control transition-colors ${
        danger ? 'text-muted hover:bg-danger/10 hover:text-danger' : 'text-muted hover:bg-sage hover:text-ink'
      }`}
    >
      {children}
    </button>
  );
}
