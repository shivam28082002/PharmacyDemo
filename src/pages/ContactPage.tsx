import { useStore } from '@/context/StoreProvider';
import { getOpenStatus } from '@/lib/hours';
import { ContactSection } from '@/components/site/ContactSection';
import { StatusPill } from '@/components/ui/primitives';

export function ContactPage() {
  const { config } = useStore();
  const status = getOpenStatus(config.hours);

  return (
    <div>
      <header className="border-b border-line bg-sage/35">
        <div className="shell flex flex-col gap-4 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <div>
            <span className="intro-mark">Get in touch</span>
            <h1 className="mt-4 text-display-lg">Talk to your pharmacist</h1>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-muted">
              Questions about a medicine, a refill, or a delivery? We are a phone call away.
            </p>
          </div>
          <StatusPill isOpen={status.isOpen} label={status.label} />
        </div>
      </header>

      <ContactSection />
    </div>
  );
}
