import { HandHeart, ClipboardCheck, MessageCircleHeart } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { SectionIntro } from '@/components/ui/primitives';
import { SmartImage } from '@/components/ui/SmartImage';

const ABOUT_PHOTO =
  'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=70';

const values = [
  {
    icon: ClipboardCheck,
    title: 'Dispensed with care',
    body: 'Every prescription is read, checked and explained. We flag interactions and confirm dosage before you leave the counter.',
  },
  {
    icon: HandHeart,
    title: 'Genuine medicines only',
    body: 'We source from authorised distributors, store cold-chain items correctly, and never stock past-dated stock.',
  },
  {
    icon: MessageCircleHeart,
    title: 'Advice you can trust',
    body: 'Ask us about substitutes, generics or side-effects. Straight answers, no upselling — the same way we would for family.',
  },
];

export function AboutPharmacy({ withIntro = true }: { withIntro?: boolean }) {
  const { config } = useStore();

  return (
    <section className="bg-sage/40 py-16">
      <div className="shell grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div className="relative order-2 lg:order-1">
          <SmartImage
            src={ABOUT_PHOTO}
            alt="A pharmacist arranging medicines on well-organised shelves"
            className="aspect-[4/3] rounded-card border border-line shadow-plate"
          />
          <div className="absolute -right-4 -top-4 hidden rounded-card border border-line bg-surface px-4 py-3 shadow-lift md:block">
            <p className="font-display text-2xl font-bold text-ink">
              Since {config.establishedYear}
            </p>
            <p className="text-xs text-muted">A familiar face on the street</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          {withIntro && (
            <SectionIntro
              mark="About the pharmacy"
              title="A small store that takes healthcare seriously"
            />
          )}
          <p className="mt-5 text-[1.05rem] leading-relaxed text-ink/90">
            {config.name} has looked after this neighbourhood for over{' '}
            {new Date().getFullYear() - config.establishedYear} years. We are a full-service retail pharmacy —
            prescription medicines, everyday OTC relief, wellness and baby care — run by people who know their
            regulars by name.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Our philosophy is simple: get the medicine right, explain it clearly, and keep the shelves honest.
            That is what a pharmacy is for.
          </p>

          <div className="mt-8 space-y-5">
            {values.map((v) => (
              <div key={v.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-surface text-forest shadow-soft">
                  <v.icon size={19} />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
