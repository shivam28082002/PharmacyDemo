import { useState } from 'react';
import { Save, RotateCcw } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import type { SettingsOverride } from '@/lib/api';
import { Field, Input, Modal } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';

export function StoreSettingsForm() {
  const { config, updateSettings, resetDemo } = useStore();
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  // Seed a flat local draft from the effective config.
  const [d, setD] = useState({
    name: config.name,
    shortName: config.shortName,
    tagline: config.tagline,
    establishedYear: String(config.establishedYear),
    phoneDisplay: config.contact.phoneDisplay,
    phoneHref: config.contact.phoneHref,
    whatsapp: config.contact.whatsapp ?? '',
    email: config.contact.email,
    address1: config.contact.addressLines[0] ?? '',
    address2: config.contact.addressLines[1] ?? '',
    city: config.contact.city,
    state: config.contact.state,
    pincode: config.contact.pincode,
    mapUrl: config.contact.mapUrl,
    pharmName: config.pharmacist.name,
    pharmQual: config.pharmacist.qualification,
    pharmReg: config.pharmacist.registrationNumber,
    pharmExp: String(config.pharmacist.experienceYears),
    licRetail: config.licence.drugLicenceRetail,
    licWholesale: config.licence.drugLicenceWholesale ?? '',
    gstin: config.licence.gstin,
    brandPrimary: config.brand.primary,
    brandAccent: config.brand.accent,
    brandSage: config.brand.sage,
  });

  const set = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setD((p) => ({ ...p, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const patch: SettingsOverride = {
      name: d.name.trim(),
      shortName: d.shortName.trim(),
      tagline: d.tagline.trim(),
      establishedYear: Number(d.establishedYear) || config.establishedYear,
      contact: {
        phoneDisplay: d.phoneDisplay.trim(),
        phoneHref: d.phoneHref.replace(/[^\d+]/g, ''),
        whatsapp: d.whatsapp.replace(/\D/g, '') || null,
        email: d.email.trim(),
        addressLines: [d.address1.trim(), d.address2.trim()].filter(Boolean),
        city: d.city.trim(),
        state: d.state.trim(),
        pincode: d.pincode.trim(),
        mapUrl: d.mapUrl.trim(),
      },
      pharmacist: {
        name: d.pharmName.trim(),
        qualification: d.pharmQual.trim(),
        registrationNumber: d.pharmReg.trim(),
        experienceYears: Number(d.pharmExp) || config.pharmacist.experienceYears,
      },
      licence: {
        drugLicenceRetail: d.licRetail.trim(),
        drugLicenceWholesale: d.licWholesale.trim() || null,
        gstin: d.gstin.trim(),
      },
      brand: {
        primary: d.brandPrimary,
        accent: d.brandAccent,
        sage: d.brandSage,
      },
    };
    await updateSettings(patch);
    setSaving(false);
    toast.success('Store settings saved — your site is updated.');
  };

  const doReset = async () => {
    await resetDemo();
    setResetOpen(false);
    toast.info('Demo reset to the original sample data. Reloading.');
    window.setTimeout(() => window.location.reload(), 600);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <SettingsCard title="Store identity" note="Shown across the whole site.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Store name" htmlFor="st-name"><Input id="st-name" value={d.name} onChange={set('name')} /></Field>
          <Field label="Short name" htmlFor="st-short" hint="Used in the logo & titles"><Input id="st-short" value={d.shortName} onChange={set('shortName')} /></Field>
          <Field label="Tagline" htmlFor="st-tag"><Input id="st-tag" value={d.tagline} onChange={set('tagline')} /></Field>
          <Field label="Established year" htmlFor="st-year"><Input id="st-year" type="number" value={d.establishedYear} onChange={set('establishedYear')} /></Field>
        </div>
      </SettingsCard>

      <SettingsCard title="Contact & location">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Phone (display)" htmlFor="st-phone"><Input id="st-phone" value={d.phoneDisplay} onChange={set('phoneDisplay')} /></Field>
          <Field label="Phone (dial)" htmlFor="st-phoneh" hint="Digits for the call button, e.g. +919876543210"><Input id="st-phoneh" value={d.phoneHref} onChange={set('phoneHref')} /></Field>
          <Field label="WhatsApp number" htmlFor="st-wa" hint="Leave blank to hide WhatsApp"><Input id="st-wa" value={d.whatsapp} onChange={set('whatsapp')} placeholder="919876543210" /></Field>
          <Field label="Email" htmlFor="st-email"><Input id="st-email" type="email" value={d.email} onChange={set('email')} /></Field>
          <Field label="Address line 1" htmlFor="st-a1"><Input id="st-a1" value={d.address1} onChange={set('address1')} /></Field>
          <Field label="Address line 2" htmlFor="st-a2"><Input id="st-a2" value={d.address2} onChange={set('address2')} /></Field>
          <Field label="City" htmlFor="st-city"><Input id="st-city" value={d.city} onChange={set('city')} /></Field>
          <Field label="State" htmlFor="st-state"><Input id="st-state" value={d.state} onChange={set('state')} /></Field>
          <Field label="PIN code" htmlFor="st-pin"><Input id="st-pin" value={d.pincode} onChange={set('pincode')} /></Field>
          <Field label="Map URL" htmlFor="st-map"><Input id="st-map" value={d.mapUrl} onChange={set('mapUrl')} /></Field>
        </div>
      </SettingsCard>

      <SettingsCard title="Pharmacist" note="Only enter verified credentials before going live.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" htmlFor="st-pn"><Input id="st-pn" value={d.pharmName} onChange={set('pharmName')} /></Field>
          <Field label="Qualification" htmlFor="st-pq"><Input id="st-pq" value={d.pharmQual} onChange={set('pharmQual')} /></Field>
          <Field label="Registration number" htmlFor="st-pr"><Input id="st-pr" value={d.pharmReg} onChange={set('pharmReg')} /></Field>
          <Field label="Experience (years)" htmlFor="st-pe"><Input id="st-pe" type="number" value={d.pharmExp} onChange={set('pharmExp')} /></Field>
        </div>
      </SettingsCard>

      <SettingsCard title="Licence & tax" note="Never present unverified numbers as genuine.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Retail drug licence" htmlFor="st-lr"><Input id="st-lr" value={d.licRetail} onChange={set('licRetail')} /></Field>
          <Field label="Wholesale drug licence" htmlFor="st-lw"><Input id="st-lw" value={d.licWholesale} onChange={set('licWholesale')} /></Field>
          <Field label="GSTIN" htmlFor="st-gst"><Input id="st-gst" value={d.gstin} onChange={set('gstin')} /></Field>
        </div>
      </SettingsCard>

      <SettingsCard title="Brand colours" note="Saved changes recolour the entire site instantly.">
        <div className="grid gap-5 sm:grid-cols-3">
          <ColorField label="Primary" value={d.brandPrimary} onChange={set('brandPrimary')} />
          <ColorField label="Accent" value={d.brandAccent} onChange={set('brandAccent')} />
          <ColorField label="Sage / soft" value={d.brandSage} onChange={set('brandSage')} />
        </div>
      </SettingsCard>

      <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="button" variant="danger" onClick={() => setResetOpen(true)}>
          <RotateCcw size={16} />
          Reset demo data
        </Button>
        <Button type="submit" size="lg" disabled={saving}>
          <Save size={17} />
          {saving ? 'Saving…' : 'Save settings'}
        </Button>
      </div>

      <Modal
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title="Reset demo data?"
        description="This clears all your edits and restores the original sample store."
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setResetOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={doReset}>Reset everything</Button>
          </div>
        }
      >
        <p className="text-sm text-muted">
          Inventory, stock history and store settings in this browser will return to the demo defaults. This cannot
          be undone.
        </p>
      </Modal>
    </form>
  );
}

function SettingsCard({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-surface p-6 shadow-soft">
      <h2 className="font-display text-base font-bold text-ink">{title}</h2>
      {note && <p className="mt-1 mb-5 text-sm text-muted">{note}</p>}
      <div className={note ? '' : 'mt-5'}>{children}</div>
    </section>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <Field label={label} htmlFor={`col-${label}`}>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          onChange={onChange}
          className="h-11 w-12 shrink-0 cursor-pointer rounded-control border border-line bg-surface p-1"
          aria-label={`${label} colour picker`}
        />
        <Input id={`col-${label}`} value={value} onChange={onChange} className="font-mono text-sm" />
      </div>
    </Field>
  );
}
