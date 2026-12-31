import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, RefreshCw, Settings, type LucideIcon } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { cn } from '@/lib/cn';

const items: Array<{ to: string; label: string; icon: LucideIcon }> = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/inventory', label: 'Inventory', icon: Package },
  { to: '/admin/stock', label: 'Stock updates', icon: RefreshCw },
  { to: '/admin/settings', label: 'Store settings', icon: Settings },
];

export function AdminSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { config } = useStore();
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-forest text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>
        <div className="leading-tight">
          <p className="font-display text-sm font-bold text-ink">{config.shortName} Admin</p>
          <p className="text-[0.7rem] text-muted">Store console</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Admin">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-control px-3 py-2.5 text-sm font-medium transition-colors',
                isActive ? 'bg-forest text-white shadow-soft' : 'text-muted hover:bg-sage/60 hover:text-ink',
              )
            }
          >
            <it.icon size={18} />
            {it.label}
          </NavLink>
        ))}
      </nav>

      <div className="m-3 rounded-control bg-sage/60 p-3">
        <p className="text-xs font-semibold text-forest">Demo console</p>
        <p className="mt-1 text-[0.7rem] leading-relaxed text-muted">
          Changes are saved in this browser only. Use “Reset demo” in Settings to restore the sample data.
        </p>
      </div>
    </div>
  );
}
