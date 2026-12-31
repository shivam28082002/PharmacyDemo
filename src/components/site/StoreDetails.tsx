import { MapPin, Phone, Clock, Navigation } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { getOpenStatus, summariseHours } from '@/lib/hours';
import { SectionIntro, StatusPill } from '@/components/ui/primitives';
import { AnchorButton } from '@/components/ui/Button';

export function StoreDetails() {
  const { config } = useStore();
  const status = getOpenStatus(config.hours);
  const hours = summariseHours(config.hours);
  const todayIdx = new Date().getDay();
  const todayShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][todayIdx];

  return (
    <section className="shell py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionIntro mark="Find us" title="Pop in, or give us a ring" />
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            We are easy to reach and happy to help over the phone — call ahead and we will keep your order ready
            at the counter.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex gap-3.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-forest" />
              <div>
                <p className="text-sm font-semibold text-ink">Address</p>
                <p className="mt-0.5 text-sm text-muted">
                  {config.contact.addressLines.join(', ')}, {config.contact.city}, {config.contact.state}{' '}
                  {config.contact.pincode}
                </p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <Phone size={18} className="mt-0.5 shrink-0 text-forest" />
              <div>
                <p className="text-sm font-semibold text-ink">Phone</p>
                <a href={`tel:${config.contact.phoneHref}`} className="mt-0.5 block text-sm text-muted hover:text-forest">
                  {config.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <AnchorButton href={config.contact.mapUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
              <Navigation size={16} />
              Get directions
            </AnchorButton>
            <AnchorButton href={`tel:${config.contact.phoneHref}`}>
              <Phone size={16} />
              Call now
            </AnchorButton>
          </div>
        </div>

        <div className="rounded-card border border-line bg-surface p-6 shadow-soft">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Clock size={18} className="text-forest" /> Opening hours
            </h3>
            <StatusPill isOpen={status.isOpen} label={status.isOpen ? 'Open now' : 'Closed'} />
          </div>
          <ul className="mt-5 divide-y divide-line">
            {hours.map((row) => {
              const isToday = row.days.includes(todayShort);
              return (
                <li
                  key={row.days}
                  className={`flex items-center justify-between py-3 text-sm ${isToday ? 'font-semibold text-ink' : 'text-muted'}`}
                >
                  <span className="flex items-center gap-2">
                    {row.days}
                    {isToday && <span className="rounded-[4px] bg-sage px-1.5 py-0.5 text-[0.6rem] font-semibold text-forest">Today</span>}
                  </span>
                  <span>{row.time}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 text-xs text-muted">{status.detail}</p>
        </div>
      </div>
    </section>
  );
}
