import { ShieldCheck, Snowflake, CreditCard, Truck, Thermometer, ClipboardList } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { AboutPharmacy } from '@/components/site/AboutPharmacy';
import { PharmacistProfile } from '@/components/site/PharmacistProfile';
import { SectionIntro } from '@/components/ui/primitives';

const facilities = [
  { icon: ClipboardList, label: 'Prescription counter', note: 'Pharmacist-checked dispensing' },
  { icon: Snowflake, label: 'Air-conditioned storage', note: 'Stable temperature all day' },
  { icon: Thermometer, label: 'Cold-chain fridge', note: 'For insulin & vaccines' },
  { icon: Truck, label: 'Local home delivery', note: 'Within the neighbourhood' },
  { icon: CreditCard, label: 'Card & UPI accepted', note: 'Cashless, with GST bill' },
  { icon: ShieldCheck, label: 'Genuine-source stock', note: 'Authorised distributors only' },
];

export function AboutPage() {
  const { config } = useStore();

  const credentials = [
    { label: 'Retail drug licence', value: config.licence.drugLicenceRetail, demo: true },
    { label: 'Wholesale drug licence', value: config.licence.drugLicenceWholesale ?? '—', demo: !!config.licence.drugLicenceWholesale },
    { label: 'GSTIN', value: config.licence.gstin, demo: true },
    { label: 'Pharmacist registration', value: config.pharmacist.registrationNumber, demo: true },
  ];

  return (
    <div>
      {/* Page header */}
      <header className="border-b border-line bg-sage/35">
        <div className="shell py-14 md:py-16">
          <span className="intro-mark">About us</span>
          <h1 className="mt-4 max-w-2xl text-display-lg">
            Looking after this neighbourhood since {config.establishedYear}
          </h1>
          <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-muted">
            {config.name} is an independent, family-run pharmacy. Here is who we are, what we stand for, and the
            people and facilities behind the counter.
          </p>
        </div>
      </header>

      <AboutPharmacy withIntro={false} />

      {/* Mission + credentials */}
      <section className="shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionIntro mark="Mission & values" title="Why we do this" />
            <p className="mt-5 leading-relaxed text-ink/90">
              We believe good healthcare starts with a pharmacy you can trust. Our job is to make sure the right
              medicine reaches the right person, safely — and that nobody leaves confused about how to take it.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Honesty over sales — we recommend what you need, not what earns most.',
                'Accuracy in dispensing — every prescription double-checked.',
                'Accessibility — fair prices, generics offered, phone support.',
              ].map((v) => (
                <li key={v} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" />
                  {v}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-card border border-line bg-surface p-7 shadow-soft">
            <h3 className="font-display text-lg font-bold text-ink">Our credentials</h3>
            <p className="mt-1.5 text-sm text-muted">
              Displayed for transparency. On this demo, licence and registration numbers are sample values.
            </p>
            <dl className="mt-6 divide-y divide-line">
              {credentials.map((c) => (
                <div key={c.label} className="flex items-center justify-between gap-4 py-3.5">
                  <dt className="text-sm text-muted">{c.label}</dt>
                  <dd className="flex items-center gap-2 text-sm font-medium text-ink">
                    {c.value}
                    {c.demo && <span className="demo-tag">Demo</span>}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 rounded-control bg-sage/60 p-3 text-xs leading-relaxed text-forest">
              A website does not by itself prove regulatory compliance. Always verify a pharmacy's current licence
              with the issuing drug-control authority.
            </p>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-sage/40 py-16">
        <div className="shell">
          <SectionIntro mark="Store facilities" title="Set up to do the job properly" />
          <div className="mt-8 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f) => (
              <div key={f.label} className="flex items-start gap-3.5 bg-surface p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-sage text-forest">
                  <f.icon size={19} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{f.label}</p>
                  <p className="mt-0.5 text-xs text-muted">{f.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PharmacistProfile />
    </div>
  );
}
