import { ShieldCheck, Clock, MapPin, Truck } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { getOpenStatus } from '@/lib/hours';
import { LinkButton, AnchorButton } from '@/components/ui/Button';
import { StatusPill } from '@/components/ui/primitives';
import { SmartImage } from '@/components/ui/SmartImage';

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=1100&q=70';

export function HeroSection() {
  const { config } = useStore();
  const status = getOpenStatus(config.hours);

  return (
    <section className="relative overflow-hidden">
      {/* soft sage field behind the hero */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[70%] bg-gradient-to-b from-sage/70 to-transparent" />

      <div className="shell grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20">
        {/* Left — message */}
        <div>
          <div className="rise" style={{ animationDelay: '0ms' }}>
            <StatusPill isOpen={status.isOpen} label={status.label} />
          </div>

          <h1 className="rise mt-6 text-display-xl" style={{ animationDelay: '70ms' }}>
            Your trusted
            <br />
            neighbourhood pharmacy
          </h1>

          <p
            className="rise mt-5 max-w-xl text-[1.12rem] leading-relaxed text-muted"
            style={{ animationDelay: '140ms' }}
          >
            Quality medicines, trusted healthcare essentials and professional pharmacy assistance — all in one
            place, a short walk from home.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: '210ms' }}>
            <LinkButton to="/catalogue" size="lg">
              Browse medicines
            </LinkButton>
            <AnchorButton href={`tel:${config.contact.phoneHref}`} variant="secondary" size="lg">
              Call the pharmacy
            </AnchorButton>
          </div>

          <dl className="rise mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6" style={{ animationDelay: '280ms' }}>
            {[
              { n: `${new Date().getFullYear() - config.establishedYear}+ yrs`, l: 'Serving locally' },
              { n: `${config.pharmacist.experienceYears} yrs`, l: 'Pharmacist experience' },
              { n: 'Daily', l: 'Stock updates' },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-bold text-ink">{s.n}</dt>
                <dd className="mt-1 text-sm text-muted">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right — framed photo with the verified store plate */}
        <div className="rise relative" style={{ animationDelay: '160ms' }}>
          <div className="relative rounded-card border border-line bg-surface p-2.5 shadow-plate">
            <SmartImage
              src={HERO_PHOTO}
              alt="Inside the pharmacy — stocked shelves and the dispensing counter"
              className="aspect-[4/5] rounded-[0.6rem] sm:aspect-[5/5]"
              eager
            />

            {/* Store plate — the signature device */}
            <div className="absolute -bottom-5 left-5 right-5 rounded-card border border-line bg-surface/95 p-4 shadow-lift backdrop-blur sm:left-auto sm:right-6 sm:w-[18rem]">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-base font-bold leading-tight text-ink">{config.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                    <MapPin size={12} className="text-emerald2" />
                    {config.contact.city}, {config.contact.state}
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-control bg-sage text-forest">
                  <ShieldCheck size={18} />
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs">
                <span className="text-muted">
                  Lic. <span className="font-medium text-ink">{config.licence.drugLicenceRetail}</span>
                </span>
                <span className="demo-tag">Demo</span>
              </div>
            </div>
          </div>

          {/* floating micro-cards */}
          <div className="absolute -left-3 top-8 hidden items-center gap-2 rounded-control border border-line bg-surface px-3 py-2 text-sm shadow-lift sm:flex">
            <Clock size={15} className="text-forest" />
            <span className="font-medium text-ink">Open late till 9:30</span>
          </div>
          <div className="absolute -right-3 bottom-28 hidden items-center gap-2 rounded-control border border-line bg-surface px-3 py-2 text-sm shadow-lift md:flex">
            <Truck size={15} className="text-forest" />
            <span className="font-medium text-ink">Local delivery</span>
          </div>
        </div>
      </div>
    </section>
  );
}
