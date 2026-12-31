import { GraduationCap, BadgeCheck, CalendarClock } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { SectionIntro } from '@/components/ui/primitives';
import { SmartImage } from '@/components/ui/SmartImage';

export function PharmacistProfile() {
  const { config } = useStore();
  const p = config.pharmacist;

  const facts = [
    { icon: GraduationCap, label: 'Qualification', value: p.qualification, demo: false },
    { icon: BadgeCheck, label: 'Registration no.', value: p.registrationNumber, demo: true },
    { icon: CalendarClock, label: 'Experience', value: `${p.experienceYears} years`, demo: false },
  ];

  return (
    <section id="pharmacist" className="shell scroll-mt-24 py-16">
      <SectionIntro
        mark="Who you'll meet"
        title="Your pharmacist, at the counter every day"
        lead="A registered pharmacist is always present during opening hours — not a helpdesk, a real person you can ask."
      />

      <div className="mt-10 grid gap-8 overflow-hidden rounded-card border border-line bg-surface shadow-soft md:grid-cols-[18rem_1fr]">
        <div className="relative">
          <SmartImage
            src={p.photo}
            alt={`${p.name}, registered pharmacist`}
            className="aspect-square h-full w-full md:aspect-auto"
          />
          <span className="absolute left-4 top-4 demo-tag">Demo profile</span>
        </div>

        <div className="p-7 md:py-9 md:pr-9">
          <h3 className="font-display text-2xl font-bold text-ink">{p.name}</h3>
          <p className="mt-1 text-sm font-medium text-forest">Registered Pharmacist</p>

          <p className="mt-5 max-w-xl leading-relaxed text-muted">
            “I would rather spend an extra two minutes making sure you understand your medicine than have you leave
            unsure. If a cheaper generic will do the same job, I will tell you.”
          </p>

          <dl className="mt-7 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-sage text-forest">
                  <f.icon size={17} />
                </span>
                <div>
                  <dt className="text-xs text-muted">{f.label}</dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-ink">
                    {f.value}
                    {f.demo && <span className="demo-tag">Demo</span>}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
