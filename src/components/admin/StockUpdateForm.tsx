import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus, Save } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { availabilityOf } from '@/lib/format';
import { Field, Input, Select, AvailabilityPill } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';

export function StockUpdateForm({ presetId }: { presetId?: string | null }) {
  const { medicines, adjustStock } = useStore();
  const toast = useToast();
  const sorted = useMemo(() => [...medicines].sort((a, b) => a.name.localeCompare(b.name)), [medicines]);

  const [selectedId, setSelectedId] = useState<string>(presetId ?? sorted[0]?.id ?? '');
  const [qty, setQty] = useState<string>('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  const selected = medicines.find((m) => m.id === selectedId) ?? null;

  // When the target medicine changes (incl. a preset from the restock list),
  // reset the quantity field to its current stock so edits start from reality.
  useEffect(() => {
    if (presetId) setSelectedId(presetId);
  }, [presetId]);

  useEffect(() => {
    if (selected) setQty(String(selected.stock));
  }, [selectedId]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!selected) {
    return <p className="text-sm text-muted">Add a medicine first to update its stock.</p>;
  }

  const numericQty = Number(qty);
  const valid = Number.isFinite(numericQty) && numericQty >= 0 && Number.isInteger(numericQty);
  const changed = valid && numericQty !== selected.stock;
  const step = (delta: number) => setQty((q) => String(Math.max(0, (Number(q) || 0) + delta)));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) {
      toast.error('Enter a whole number of 0 or more.');
      return;
    }
    if (!changed) {
      toast.info('Quantity is unchanged.');
      return;
    }
    setSaving(true);
    await adjustStock(selected.id, numericQty, note.trim());
    setSaving(false);
    toast.success(`${selected.name} stock set to ${numericQty}.`);
    setNote('');
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <Field label="Medicine" htmlFor="s-med">
        <Select id="s-med" value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
          {sorted.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} — {m.brand} ({m.stock} in stock)
            </option>
          ))}
        </Select>
      </Field>

      <div className="flex items-center justify-between rounded-control border border-line bg-warm/50 px-4 py-3">
        <div>
          <p className="text-xs text-muted">Current stock</p>
          <p className="font-display text-xl font-bold text-ink">{selected.stock}</p>
        </div>
        <AvailabilityPill status={availabilityOf(selected)} />
      </div>

      <Field label="New quantity" htmlFor="s-qty" hint="Set the counted stock on hand.">
        <div className="flex items-stretch gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-line text-ink transition-colors hover:bg-sage"
            aria-label="Decrease by one"
          >
            <Minus size={16} />
          </button>
          <Input id="s-qty" type="number" min={0} value={qty} onChange={(e) => setQty(e.target.value)} className="text-center" inputMode="numeric" />
          <button
            type="button"
            onClick={() => step(1)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-line text-ink transition-colors hover:bg-sage"
            aria-label="Increase by one"
          >
            <Plus size={16} />
          </button>
        </div>
      </Field>

      <div className="flex flex-wrap gap-2">
        {[10, 25, 50].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => step(n)}
            className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-forest/40 hover:text-ink"
          >
            + {n}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setQty('0')}
          className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition-colors hover:border-danger/40 hover:text-danger"
        >
          Mark out of stock
        </button>
      </div>

      <Field label="Note (optional)" htmlFor="s-note">
        <Input id="s-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Weekly count, new delivery received" />
      </Field>

      <Button type="submit" size="lg" className="w-full" disabled={saving || !changed}>
        <Save size={17} />
        {saving ? 'Saving…' : 'Update stock'}
      </Button>
    </form>
  );
}
