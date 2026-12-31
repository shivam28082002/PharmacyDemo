import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { getOpenStatus, summariseHours } from '@/lib/hours';
import { Logo } from '@/components/layout/Logo';

export function SiteFooter() {
  const { config } = useStore();
  const status = getOpenStatus(config.hours);
  const hours = summariseHours(config.hours);

  return (
    <footer className="mt-24 border-t border-line bg-ink text-warm/90">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
        <div>
          <div className="[&_span]:text-warm">
            <Logo />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-warm/65">
            {config.name} — serving the neighbourhood since {config.establishedYear}. {config.tagline}
          </p>
          <p className="mt-4 text-xs text-warm/50">
            Drug Licence (retail): <span className="font-medium text-warm/80">{config.licence.drugLicenceRetail}</span>{' '}
            <span className="rounded-[4px] bg-warm/10 px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-wide text-warm/70">
              Demo
            </span>
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-semibold text-warm">Explore</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-warm/65">
            {[
              ['/', 'Home'],
              ['/about', 'About us'],
              ['/catalogue', 'Medicines'],
              ['/about#pharmacist', 'Our pharmacist'],
              ['/contact', 'Contact'],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-warm">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-semibold text-warm">Reach us</h3>
          <ul className="mt-4 space-y-3 text-sm text-warm/65">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-emerald2" />
              <span>
                {config.contact.addressLines.join(', ')}, {config.contact.city}, {config.contact.state}{' '}
                {config.contact.pincode}
              </span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-emerald2" />
              <a href={`tel:${config.contact.phoneHref}`} className="transition-colors hover:text-warm">
                {config.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={16} className="mt-0.5 shrink-0 text-emerald2" />
              <a href={`mailto:${config.contact.email}`} className="break-all transition-colors hover:text-warm">
                {config.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold text-warm">
            <Clock size={15} className="text-emerald2" /> Opening hours
          </h3>
          <ul className="mt-4 space-y-1.5 text-sm text-warm/65">
            {hours.map((row) => (
              <li key={row.days} className="flex justify-between gap-4">
                <span>{row.days}</span>
                <span className="text-warm/80">{row.time}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs font-medium text-emerald2">{status.label}</p>
        </div>
      </div>

      <div className="border-t border-warm/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-warm/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {config.name}. Website by{' '}
            <span className="font-semibold text-warm/80">SSLC STARTUP</span>.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/contact" className="transition-colors hover:text-warm">
              Privacy policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-warm">
              Terms
            </Link>
            <Link to="/admin" className="transition-colors hover:text-warm">
              Store admin
            </Link>
          </div>
        </div>
        <div className="border-t border-warm/10">
          <p className="shell py-4 text-[0.7rem] leading-relaxed text-warm/45">
            <strong className="font-semibold text-warm/60">Medical disclaimer:</strong> This website is for
            information and store contact only. It does not provide medical advice and is not a substitute for
            consultation with a qualified doctor or pharmacist. Medicines shown are for reference; prescription
            medicines are dispensed only against a valid prescription, verified in store. Availability and prices are
            indicative. All store, licence and pharmacist details on this demo are clearly-marked sample data.
          </p>
        </div>
      </div>
    </footer>
  );
}
