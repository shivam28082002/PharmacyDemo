import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { categories } from '@/data/medicines';
import { availabilityOf } from '@/lib/format';
import type { CategoryKey } from '@/types';
import { MedicineCard } from '@/components/site/MedicineCard';
import { Input, Select, EmptyState, Spinner } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

type AvailFilter = 'all' | 'available' | 'rx';
type SortKey = 'name' | 'price-asc' | 'price-desc';

export function CataloguePage() {
  const { medicines, loading } = useStore();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [avail, setAvail] = useState<AvailFilter>('all');
  const [sort, setSort] = useState<SortKey>('name');

  const activeCategory = (params.get('category') as CategoryKey | null) ?? 'all';

  // keep the document scrolled to the top of results when the category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeCategory]);

  const setCategory = (key: string) => {
    const next = new URLSearchParams(params);
    if (key === 'all') next.delete('category');
    else next.set('category', key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = medicines.filter((m) => {
      if (activeCategory !== 'all' && m.category !== activeCategory) return false;
      if (avail === 'available' && availabilityOf(m) === 'out-of-stock') return false;
      if (avail === 'rx' && !m.rx) return false;
      if (q) {
        const hay = `${m.name} ${m.brand} ${m.composition}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === 'price-asc') return a.priceInr - b.priceInr;
      if (sort === 'price-desc') return b.priceInr - a.priceInr;
      return a.name.localeCompare(b.name);
    });
    return list;
  }, [medicines, activeCategory, avail, query, sort]);

  const hasFilters = query || activeCategory !== 'all' || avail !== 'all';

  const clearAll = () => {
    setQuery('');
    setAvail('all');
    setSort('name');
    setCategory('all');
  };

  return (
    <div className="shell py-12">
      <header className="max-w-2xl">
        <span className="intro-mark">Medicine catalogue</span>
        <h1 className="mt-4 text-display-lg">Find what you need</h1>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">
          Search our shelves and check live availability. Prescription medicines are shown for reference and are
          dispensed only against a valid prescription.
        </p>
      </header>

      {/* Controls */}
      <div className="sticky top-[4.5rem] z-20 mt-8 rounded-card border border-line bg-warm/90 p-4 backdrop-blur">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, brand or composition…"
              className="pl-10"
              aria-label="Search medicines"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-ink"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Select value={avail} onChange={(e) => setAvail(e.target.value as AvailFilter)} aria-label="Availability filter" className="w-auto">
              <option value="all">All items</option>
              <option value="available">In stock only</option>
              <option value="rx">Prescription only</option>
            </Select>
            <Select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort order" className="w-auto">
              <option value="name">Name A–Z</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </Select>
          </div>
        </div>

        {/* Category chips */}
        <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
          <CategoryChip label="All" active={activeCategory === 'all'} onClick={() => setCategory('all')} />
          {categories.map((c) => (
            <CategoryChip
              key={c.key}
              label={c.label}
              active={activeCategory === c.key}
              onClick={() => setCategory(c.key)}
            />
          ))}
        </div>
      </div>

      {/* Results */}
      <div className="mt-6 flex items-center justify-between">
        <p className="flex items-center gap-2 text-sm text-muted">
          <SlidersHorizontal size={15} />
          {loading ? 'Loading…' : `${filtered.length} ${filtered.length === 1 ? 'result' : 'results'}`}
        </p>
        {hasFilters && (
          <button type="button" onClick={clearAll} className="text-sm font-medium text-forest hover:text-emerald2">
            Clear filters
          </button>
        )}
      </div>

      {loading ? (
        <div className="grid place-items-center py-24">
          <Spinner label="Loading the catalogue" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No medicines match your search"
            message="Try a different spelling or clear the filters. If you can't find something, just call the pharmacy — we may have it behind the counter."
            icon={Search}
            action={
              <Button variant="secondary" onClick={clearAll}>
                Clear filters
              </Button>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((m) => (
            <MedicineCard key={m.id} medicine={m} />
          ))}
        </div>
      )}
    </div>
  );
}

function CategoryChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors',
        active
          ? 'border-forest bg-forest text-white'
          : 'border-line bg-surface text-muted hover:border-forest/40 hover:text-ink',
      )}
    >
      {label}
    </button>
  );
}
