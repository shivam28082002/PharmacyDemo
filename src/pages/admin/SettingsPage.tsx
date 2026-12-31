import { Info } from 'lucide-react';
import { StoreSettingsForm } from '@/components/admin/StoreSettingsForm';

export function SettingsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink">Store settings</h1>
        <p className="mt-1 text-sm text-muted">Everything here reskins the public website for this store.</p>
      </div>

      <div className="flex items-start gap-3 rounded-card border border-forest/20 bg-sage/50 p-4">
        <Info size={18} className="mt-0.5 shrink-0 text-forest" />
        <p className="text-sm leading-relaxed text-ink/80">
          This is a demo. All values start as clearly-marked sample data. Replace them with the pharmacy's{' '}
          <strong className="font-semibold">verified</strong> details before the site goes live — never publish an
          unverified drug-licence or registration number as genuine.
        </p>
      </div>

      <StoreSettingsForm />
    </div>
  );
}
