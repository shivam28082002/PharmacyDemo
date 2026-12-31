import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/data/medicines';
import { useStore } from '@/context/StoreProvider';
import { availabilityOf } from '@/lib/format';
import { SectionIntro } from '@/components/ui/primitives';
import { CategoryIcon } from '@/components/site/CategoryIcon';

export function MedicineCategories() {
  const { medicines } = useStore();

  const countFor = (key: string) =>
    medicines.filter((m) => m.category === key && availabilityOf(m) !== 'out-of-stock').length;

  return (
    <section className="shell py-16">
      <SectionIntro
        mark="What we stock"
        title="Everything a household needs, in six aisles"
        lead="From daily essentials to specialist care. Browse by category, check live availability, then call or visit to collect."
      />

      <div className="mt-10 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.key}
            to={`/catalogue?category=${cat.key}`}
            className="group relative flex flex-col bg-surface p-6 transition-colors duration-200 hover:bg-sage/35"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-control bg-sage text-forest transition-colors group-hover:bg-forest group-hover:text-white">
                <CategoryIcon name={cat.icon} />
              </span>
              <ArrowUpRight
                size={18}
                className="text-muted/50 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-forest"
              />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{cat.label}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{cat.blurb}</p>
            <p className="mt-4 text-xs font-medium text-forest">{countFor(cat.key)} items available</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
