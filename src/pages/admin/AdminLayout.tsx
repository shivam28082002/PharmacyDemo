import { useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ExternalLink, LogOut } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export function AdminLayout() {
  const { isAuthed, logout } = useStore();
  const toast = useToast();
  const location = useLocation();
  const [drawer, setDrawer] = useState(false);

  if (!isAuthed) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="min-h-screen bg-warm lg:grid lg:grid-cols-[16rem_1fr]">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen border-r border-line bg-surface lg:block">
        <AdminSidebar />
      </aside>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setDrawer(false)} />
          <div className="absolute left-0 top-0 h-full w-72 border-r border-line bg-surface">
            <AdminSidebar onNavigate={() => setDrawer(false)} />
          </div>
        </div>
      )}

      <div className="flex min-h-screen flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-warm/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-control text-ink hover:bg-sage lg:hidden"
              onClick={() => setDrawer((v) => !v)}
              aria-label="Toggle menu"
            >
              {drawer ? <X size={20} /> : <Menu size={20} />}
            </button>
            <span className="rounded-[4px] bg-sage px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-forest">
              Demo admin
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-control px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-sage hover:text-ink sm:flex"
            >
              <ExternalLink size={15} />
              View site
            </Link>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                logout();
                toast.info('Signed out of the admin console.');
              }}
            >
              <LogOut size={15} />
              Sign out
            </Button>
          </div>
        </header>

        <main className={cn('flex-1 px-4 py-6 sm:px-6 lg:px-8')}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
