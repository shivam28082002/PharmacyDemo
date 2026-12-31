import { useState } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * Discreet, honest "this is a demo" marker required by the brief and the
 * trust rules. Fixed, dismissible, out of the way of the real content.
 */
export function DemoRibbon() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <div
      className={cn(
        'fixed bottom-4 left-4 z-40 hidden items-center gap-2 rounded-full border border-forest/20 bg-surface/95 py-1.5 pl-3 pr-1.5 text-xs shadow-soft backdrop-blur sm:flex',
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-emerald2" />
      <span className="font-medium text-ink">Demo website</span>
      <span className="text-muted">·</span>
      <span className="font-semibold text-forest">SSLC STARTUP</span>
      <button
        type="button"
        onClick={() => setHidden(true)}
        className="ml-1 rounded-full p-1 text-muted transition-colors hover:bg-sage hover:text-ink"
        aria-label="Hide demo label"
      >
        <X size={13} />
      </button>
    </div>
  );
}
