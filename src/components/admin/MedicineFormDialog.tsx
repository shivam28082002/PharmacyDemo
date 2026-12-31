import { useEffect, useState } from 'react';
import type { CategoryKey, Medicine } from '@/types';
import { categories } from '@/data/medicines';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { Modal, Field, Input, Select } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';

type Draft = {
  id: string;
  name: string;
  brand: string;
  composition: string;
  category: CategoryKey;
  rx: boolean;
  priceInr: string;
  packLabel: string;
  stock: string;
  reorderLevel: string;
};

const emptyDraft = (id: string): Draft => ({
  id,
  name: '',
  brand: '',
  composition: '',
  category: 'otc',
  rx: false,
  priceInr: '',
  packLabel: '',
  stock: '',
  reorderLevel: '10',
});

function fromMedicine(m: Medicine): Draft {
  return {
    id: m.id,
    name: m.name,
    brand: m.brand,
    composition: m.composition,
    category: m.category,
    rx: m.rx,
    priceInr: String(m.priceInr),
    packLabel: m.packLabel,
    stock: String(m.stock),
    reorderLevel: String(m.reorderLevel),
  };
}

type Errors = Partial<Record<keyof Draft, string>>;

export function MedicineFormDialog({
  open,
  onClose,
  editing,
  newId,
}: {
  open: boolean;
  onClose: () => void;
  editing: Medicine | null;
  newId: string;
}) {
  const { saveMedicine } = useStore();
  const toast = useToast();
  const [draft, setDraft] = useState<Draft>(emptyDraft(newId));
  const [errors, setErrors] = useState<Errors>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setDraft(editing ? fromMedicine(editing) : emptyDraft(newId));
  }, [open, editing, newId]);

  const set =
    (key: keyof Draft) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
      setDraft((d) => ({ ...d, [key]: value }));
      setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
    };

  const validate = (): Errors => {
    const e: Errors = {};
    if (draft.name.trim().length < 2) e.name = 'Enter the medicine name.';
    if (draft.brand.trim().length < 1) e.brand = 'Enter the brand or manufacturer.';
    if (draft.composition.trim().length < 2) e.composition = 'Enter the composition.';
    const price = Number(draft.priceInr);
    if (!Number.isFinite(price) || price < 0) e.priceInr = 'Price must be 0 or more.';
    const stock = Number(draft.stock);
    if (!Number.isFinite(stock) || stock < 0 || !Number.isInteger(stock)) e.stock = 'Stock must be a whole number.';
    const reorder = Number(draft.reorderLevel);
    if (!Number.isFinite(reorder) || reorder < 0) e.reorderLevel = 'Reorder level must be 0 or more.';
    if (draft.packLabel.trim().length < 1) e.packLabel = 'Describe the pack (e.g. Strip of 10).';
    return e;
  };

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSaving(true);
    const record: Medicine = {
      id: draft.id,
      name: draft.name.trim(),
      brand: draft.brand.trim(),
      composition: draft.composition.trim(),
      category: draft.category,
      rx: draft.rx,
      priceInr: Math.round(Number(draft.priceInr)),
      packLabel: draft.packLabel.trim(),
      stock: Math.round(Number(draft.stock)),
      reorderLevel: Math.round(Number(draft.reorderLevel)),
      lastUpdated: new Date().toISOString().slice(0, 10),
    };
    await saveMedicine(record);
    setSaving(false);
    toast.success(editing ? `Updated ${record.name}.` : `Added ${record.name} to the catalogue.`);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? 'Edit medicine' : 'Add medicine'}
      description={editing ? `Editing ${editing.name}` : 'Add a new item to the catalogue.'}
      size="lg"
      footer={
        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="medicine-form" disabled={saving}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Add medicine'}
          </Button>
        </div>
      }
    >
      <form id="medicine-form" className="space-y-5" onSubmit={onSave} noValidate>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Medicine name" htmlFor="m-name" required error={errors.name}>
            <Input id="m-name" value={draft.name} onChange={set('name')} invalid={!!errors.name} placeholder="e.g. Dolo 650" />
          </Field>
          <Field label="Brand / manufacturer" htmlFor="m-brand" required error={errors.brand}>
            <Input id="m-brand" value={draft.brand} onChange={set('brand')} invalid={!!errors.brand} placeholder="e.g. Micro Labs" />
          </Field>
        </div>

        <Field label="Composition" htmlFor="m-comp" required error={errors.composition}>
          <Input id="m-comp" value={draft.composition} onChange={set('composition')} invalid={!!errors.composition} placeholder="e.g. Paracetamol 650 mg" />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Category" htmlFor="m-cat" required>
            <Select id="m-cat" value={draft.category} onChange={set('category')}>
              {categories.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Pack" htmlFor="m-pack" required error={errors.packLabel}>
            <Input id="m-pack" value={draft.packLabel} onChange={set('packLabel')} invalid={!!errors.packLabel} placeholder="e.g. Strip of 15 tablets" />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Price (₹)" htmlFor="m-price" required error={errors.priceInr}>
            <Input id="m-price" type="number" min={0} value={draft.priceInr} onChange={set('priceInr')} invalid={!!errors.priceInr} inputMode="numeric" />
          </Field>
          <Field label="Stock quantity" htmlFor="m-stock" required error={errors.stock}>
            <Input id="m-stock" type="number" min={0} value={draft.stock} onChange={set('stock')} invalid={!!errors.stock} inputMode="numeric" />
          </Field>
          <Field label="Reorder level" htmlFor="m-reorder" hint="Low-stock threshold" error={errors.reorderLevel}>
            <Input id="m-reorder" type="number" min={0} value={draft.reorderLevel} onChange={set('reorderLevel')} invalid={!!errors.reorderLevel} inputMode="numeric" />
          </Field>
        </div>

        <label className="flex items-start gap-3 rounded-control border border-line bg-warm/50 p-3.5">
          <input
            type="checkbox"
            checked={draft.rx}
            onChange={set('rx')}
            className="mt-0.5 h-4 w-4 rounded border-line text-forest focus:ring-emerald2"
          />
          <span>
            <span className="block text-sm font-medium text-ink">Prescription-only (Rx)</span>
            <span className="mt-0.5 block text-xs text-muted">
              Rx items are shown for reference only and are never offered for online purchase.
            </span>
          </span>
        </label>
      </form>
    </Modal>
  );
}
