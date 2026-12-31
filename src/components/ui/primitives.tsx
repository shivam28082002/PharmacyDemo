import { useEffect } from 'react';
import { X, Inbox, Loader2, type LucideIcon } from 'lucide-react';
import type { Availability } from '@/types';
import { availabilityLabel } from '@/lib/format';
import { cn } from '@/lib/cn';

/* ── Section intro (accent rule + heading + optional lead) ─────────────────── */
export function SectionIntro({
  mark,
  title,
  lead,
  align = 'left',
  className,
}: {
  mark: string;
  title: string;
  lead?: string;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div className={cn(align === 'center' && 'mx-auto max-w-2xl text-center', 'max-w-2xl', className)}>
      <span className={cn('intro-mark', align === 'center' && 'justify-center')}>{mark}</span>
      <h2 className="mt-4 text-display-md">{title}</h2>
      {lead && <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}

/* ── Availability pill ─────────────────────────────────────────────────────── */
export function AvailabilityPill({ status, className }: { status: Availability; className?: string }) {
  const styles: Record<Availability, string> = {
    'in-stock': 'bg-emerald2/12 text-forest',
    'low-stock': 'bg-warning/12 text-warning',
    'out-of-stock': 'bg-danger/12 text-danger',
  };
  const dot: Record<Availability, string> = {
    'in-stock': 'bg-emerald2',
    'low-stock': 'bg-warning',
    'out-of-stock': 'bg-danger',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        styles[status],
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', dot[status])} />
      {availabilityLabel[status]}
    </span>
  );
}

/* ── Open/closed status pill ───────────────────────────────────────────────── */
export function StatusPill({ isOpen, label }: { isOpen: boolean; label: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium',
        isOpen ? 'border-emerald2/30 bg-emerald2/10 text-forest' : 'border-warning/30 bg-warning/10 text-warning',
      )}
    >
      <span className="relative flex h-2 w-2">
        {isOpen && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald2/60" />
        )}
        <span className={cn('relative inline-flex h-2 w-2 rounded-full', isOpen ? 'bg-emerald2' : 'bg-warning')} />
      </span>
      {label}
    </span>
  );
}

/* ── Rx chip ───────────────────────────────────────────────────────────────── */
export function RxChip() {
  return (
    <span className="inline-flex items-center gap-1 rounded-[4px] border border-forest/25 bg-sage/60 px-1.5 py-0.5 text-[0.65rem] font-semibold text-forest">
      Rx only
    </span>
  );
}

/* ── Spinner ───────────────────────────────────────────────────────────────── */
export function Spinner({ label = 'Loading', className }: { label?: string; className?: string }) {
  return (
    <div className={cn('flex items-center gap-2.5 text-sm text-muted', className)} role="status">
      <Loader2 size={18} className="animate-spin text-forest" />
      <span>{label}</span>
    </div>
  );
}

/* ── Empty state ───────────────────────────────────────────────────────────── */
export function EmptyState({
  title,
  message,
  action,
  icon: Icon = Inbox,
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
      <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-forest">
        <Icon size={22} />
      </span>
      <h3 className="text-lg font-display font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted">{message}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/* ── Form field (label + control + hint/error) ─────────────────────────────── */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-danger">*</span>}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const controlBase =
  'w-full rounded-control border bg-surface px-3.5 text-[0.95rem] text-ink placeholder:text-muted/70 transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-emerald2/25';

export function Input({
  invalid,
  className,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  return (
    <input
      className={cn(controlBase, 'h-11', invalid && 'border-danger focus:border-danger focus:ring-danger/20', className)}
      {...rest}
    />
  );
}

export function Textarea({
  invalid,
  className,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  return (
    <textarea
      className={cn(controlBase, 'min-h-[96px] py-2.5', invalid && 'border-danger focus:ring-danger/20', className)}
      {...rest}
    />
  );
}

export function Select({
  invalid,
  className,
  children,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  return (
    <select
      className={cn(controlBase, 'h-11 appearance-none bg-no-repeat pr-10', invalid && 'border-danger', className)}
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%235B655E' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E\")",
        backgroundPosition: 'right 0.85rem center',
      }}
      {...rest}
    >
      {children}
    </select>
  );
}

/* ── Modal / dialog ────────────────────────────────────────────────────────── */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'md' | 'lg';
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={cn(
          'rise flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-card bg-surface shadow-lift sm:rounded-card',
          size === 'lg' ? 'sm:max-w-2xl' : 'sm:max-w-md',
        )}
      >
        <header className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h3 className="text-lg font-display font-semibold text-ink">{title}</h3>
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="-mr-1 shrink-0 rounded-control p-1.5 text-muted transition-colors hover:bg-sage hover:text-ink"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <footer className="border-t border-line bg-warm/60 px-6 py-4">{footer}</footer>}
      </div>
    </div>
  );
}
