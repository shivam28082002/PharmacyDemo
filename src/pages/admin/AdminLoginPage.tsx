import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Lock, User, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { useToast } from '@/context/ToastProvider';
import { Field, Input } from '@/components/ui/primitives';
import { Button } from '@/components/ui/Button';

export function AdminLoginPage() {
  const { isAuthed, login, config } = useStore();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const from = (location.state as { from?: string } | null)?.from ?? '/admin/dashboard';

  if (isAuthed) return <Navigate to={from} replace />;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(username, password)) {
      toast.success('Welcome back. Signed in to the store console.');
      navigate(from, { replace: true });
    } else {
      setError('Those credentials did not match. Check the demo login below.');
    }
  };

  return (
    <div className="grid min-h-screen bg-warm lg:grid-cols-2">
      {/* Brand side */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-forest p-12 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald2/30 blur-2xl" />
        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-[11px] bg-white/15">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold">{config.name}</span>
        </Link>
        <div className="relative">
          <h1 className="font-display text-3xl font-bold leading-tight">Store management console</h1>
          <p className="mt-4 max-w-sm leading-relaxed text-white/80">
            Manage your catalogue, update stock, and keep your store details current — the same website, always up
            to date.
          </p>
        </div>
        <p className="relative text-xs text-white/60">Demo environment · SSLC STARTUP</p>
      </div>

      {/* Form side */}
      <div className="flex flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink">
            <ArrowLeft size={15} />
            Back to site
          </Link>

          <h2 className="font-display text-2xl font-bold text-ink">Sign in</h2>
          <p className="mt-1.5 text-sm text-muted">Access the store admin dashboard.</p>

          <form className="mt-7 space-y-5" onSubmit={onSubmit} noValidate>
            <Field label="Username" htmlFor="username">
              <div className="relative">
                <User size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError('');
                  }}
                  className="pl-10"
                  autoComplete="username"
                  placeholder="admin"
                />
              </div>
            </Field>

            <Field label="Password" htmlFor="password" error={error}>
              <div className="relative">
                <Lock size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <Input
                  id="password"
                  type={show ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  className="px-10"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  invalid={!!error}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-ink"
                  aria-label={show ? 'Hide password' : 'Show password'}
                >
                  {show ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </Field>

            <Button type="submit" size="lg" className="w-full">
              Sign in
            </Button>
          </form>

          <div className="mt-6 rounded-control border border-dashed border-line bg-surface p-4 text-sm">
            <p className="font-medium text-ink">Demo login</p>
            <p className="mt-1 text-muted">
              Username <span className="font-semibold text-forest">admin</span> · Password{' '}
              <span className="font-semibold text-forest">aarogya123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
