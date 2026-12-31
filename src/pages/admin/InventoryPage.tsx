import { useMemo, useState } from 'react';
import { Plus, Search, PackageSearch } from 'lucide-react';
import type { CategoryKey, Medicine } from '@/types';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { categories } from '@/data/medicines';
import { availabilityOf } from '@/lib/format';
import { InventoryTable } from '@/components/admin/InventoryTable';
import { MedicineFormDialog } from '@/components/admin/MedicineFormDialog';
import { ImportExport } from '@/components/admin/ImportExport';
import { Input, Select, EmptyState, Spinner, Modal } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';

function nextMedicineId(rows: Medicine[]): string {
  const max = rows.reduce((acc, m) => {
    const match = /^med-(\d+)$/.exec(m.id);
    return match ? Math.max(acc, Number(match[1])) : acc;
  }, 0);
  return `med-${String(max + 1).padStart(4, '0')}`;
}

export function InventoryPage() {
  const { medicines, loading, deleteMedicine } = useStore();
  const toast = useToast();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | CategoryKey>('all');
  const [status, setStatus] = useState<'all' | 'low' | 'out'>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Medicine | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Medicine | null>(null);
  const [deleting, setDeleting] = useState(false);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines
      .filter((m) => {
        if (category !== 'all' && m.category !== category) return false;
        const a = availabilityOf(m);
        if (status === 'low' && a !== 'low-stock') return false;
        if (status === 'out' && a !== 'out-of-stock') return false;
        if (q && !`${m.name} ${m.brand} ${m.composition}`.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [medicines, query, category, status]);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (m: Medicine) => {
    setEditing(m);
    setFormOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    await deleteMedicine(deleteTarget.id);
    setDeleting(false);
    toast.success(`Removed ${deleteTarget.name} from the catalogue.`);
    setDeleteTarget(null);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Inventory</h1>
          <p className="mt-1 text-sm text-muted">{medicines.length} medicines in the catalogue.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ImportExport />
          <Button size="sm" onClick={openAdd}>
            <Plus size={16} />
            Add medicine
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-soft lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search medicines…" className="pl-10" aria-label="Search inventory" />
        </div>
        <div className="flex items-center gap-3">
          <Select value={category} onChange={(e) => setCategory(e.target.value as 'all' | CategoryKey)} aria-label="Category filter" className="w-auto">
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label}
              </option>
            ))}
          </Select>
          <Select value={status} onChange={(e) => setStatus(e.target.value as 'all' | 'low' | 'out')} aria-label="Stock status filter" className="w-auto">
            <option value="all">All stock</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="grid place-items-center py-20">
          <Spinner label="Loading inventory" />
        </div>
      ) : rows.length === 0 ? (
        <EmptyState
          title="No medicines found"
          message={medicines.length === 0 ? 'Add your first medicine to get started.' : 'No items match these filters.'}
          icon={PackageSearch}
          action={
            <Button onClick={openAdd}>
              <Plus size={16} /> Add medicine
            </Button>
          }
        />
      ) : (
        <InventoryTable rows={rows} onEdit={openEdit} onDelete={setDeleteTarget} />
      )}

      <MedicineFormDialog open={formOpen} onClose={() => setFormOpen(false)} editing={editing} newId={nextMedicineId(medicines)} />

      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Remove medicine?"
        description={deleteTarget ? `${deleteTarget.name} will be removed from the catalogue.` : ''}
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete} disabled={deleting}>
              {deleting ? 'Removing…' : 'Remove'}
            </Button>
          </div>
        }
      >
        <p className="text-sm text-muted">
          This only affects this demo's data in your browser. You can restore all sample data from Store Settings.
        </p>
      </Modal>
    </div>
  );
}
