import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, type LucideIcon } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { Field, Input, Textarea, Select } from '@/components/ui/primitives';
import { Button, AnchorButton } from '@/components/ui/Button';

interface FormState {
  name: string;
  phone: string;
  topic: string;
  message: string;
}
type Errors = Partial<Record<keyof FormState, string>>;

const topics = [
  { value: 'general', label: 'General enquiry' },
  { value: 'availability', label: 'Check medicine availability' },
  { value: 'refill', label: 'Prescription refill' },
  { value: 'delivery', label: 'Home delivery' },
];

export function ContactSection() {
  const { config } = useStore();
  const toast = useToast();
  const [form, setForm] = useState<FormState>({ name: '', phone: '', topic: 'general', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your name.';
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) e.phone = 'Enter a valid 10-digit phone number.';
    if (form.message.trim().length < 5) e.message = 'Tell us briefly how we can help.';
    return e;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      toast.error('Please fix the highlighted fields.');
      return;
    }
    setSubmitting(true);
    const topicLabel = topics.find((t) => t.value === form.topic)?.label ?? 'Enquiry';
    const text = `Hello ${config.shortName}, I'm ${form.name.trim()} (${form.phone.trim()}). ${topicLabel}: ${form.message.trim()}`;

    // No server in the demo — hand off to WhatsApp if configured, else email.
    window.setTimeout(() => {
      if (config.contact.whatsapp) {
        window.open(`https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      } else {
        window.location.href = `mailto:${config.contact.email}?subject=${encodeURIComponent(topicLabel)}&body=${encodeURIComponent(text)}`;
      }
      toast.success("Enquiry ready — we'll get back to you shortly.");
      setForm({ name: '', phone: '', topic: 'general', message: '' });
      setSubmitting(false);
    }, 500);
  };

  return (
    <section className="shell py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        {/* Left — details + map */}
        <div>
          <span className="intro-mark">Contact</span>
          <h2 className="mt-4 text-display-md">We're here to help</h2>
          <p className="mt-3 max-w-md leading-relaxed text-muted">
            Call, message on WhatsApp, or send the form — a pharmacist will respond during opening hours.
          </p>

          <div className="mt-8 space-y-4">
            <ContactRow icon={Phone} label="Phone" value={config.contact.phoneDisplay} href={`tel:${config.contact.phoneHref}`} />
            <ContactRow icon={Mail} label="Email" value={config.contact.email} href={`mailto:${config.contact.email}`} />
            <ContactRow
              icon={MapPin}
              label="Address"
              value={`${config.contact.addressLines.join(', ')}, ${config.contact.city} ${config.contact.pincode}`}
            />
          </div>

          {config.contact.whatsapp && (
            <AnchorButton
              href={`https://wa.me/${config.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="mt-6"
            >
              <MessageCircle size={17} className="text-emerald2" />
              Message us on WhatsApp
            </AnchorButton>
          )}

          <div className="mt-8 overflow-hidden rounded-card border border-line bg-sage">
            <iframe
              title="Store location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(
                `${config.contact.addressLines[0]}, ${config.contact.city}, ${config.contact.state}`,
              )}&output=embed`}
              className="h-56 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right — enquiry form */}
        <div className="rounded-card border border-line bg-surface p-6 shadow-soft sm:p-8">
          <h3 className="font-display text-xl font-bold text-ink">Send an enquiry</h3>
          <p className="mt-1.5 text-sm text-muted">No account needed. We reply on phone or WhatsApp.</p>

          <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Your name" htmlFor="c-name" required error={errors.name}>
                <Input id="c-name" value={form.name} onChange={set('name')} placeholder="e.g. Anjali Sharma" invalid={!!errors.name} autoComplete="name" />
              </Field>
              <Field label="Phone" htmlFor="c-phone" required error={errors.phone}>
                <Input id="c-phone" value={form.phone} onChange={set('phone')} placeholder="10-digit mobile" invalid={!!errors.phone} inputMode="tel" autoComplete="tel" />
              </Field>
            </div>
            <Field label="How can we help?" htmlFor="c-topic">
              <Select id="c-topic" value={form.topic} onChange={set('topic')}>
                {topics.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Message" htmlFor="c-message" required error={errors.message}>
              <Textarea id="c-message" value={form.message} onChange={set('message')} placeholder="Medicine name, quantity, or your question…" invalid={!!errors.message} />
            </Field>
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              <Send size={17} />
              {submitting ? 'Preparing…' : 'Send enquiry'}
            </Button>
            <p className="text-center text-xs text-muted">
              This demo form hands off to WhatsApp or email. Do not share prescriptions or health details here.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}) {
  const body = (
    <div className="flex items-start gap-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-sage text-forest">
        <Icon size={18} />
      </span>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-0.5 text-sm font-medium text-ink">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block rounded-control transition-colors hover:bg-sage/40">
      {body}
    </a>
  ) : (
    body
  );
}
