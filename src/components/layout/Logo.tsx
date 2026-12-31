import { Link } from 'react-router-dom';
import { useStore } from '@/context/StoreProvider';
import { cn } from '@/lib/cn';

/**
 * Brand mark: a medical cross inside a rounded plate + the store wordmark.
 * Pure CSS/SVG so it recolours instantly with the brand tokens — a client
 * logo image can be dropped in via Store Settings later.
 */
export function Logo({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  const { config } = useStore();
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-2.5" aria-label={config.name}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-forest text-white shadow-soft transition-transform duration-300 ease-calm group-hover:-rotate-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-[1.12rem] font-extrabold tracking-tight text-ink">
            {config.shortName}
          </span>
          <span className={cn('block text-[0.7rem] font-medium text-muted')}>Medical Store</span>
        </span>
      )}
    </Link>
  );
}
