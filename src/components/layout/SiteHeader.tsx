import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { useStore } from '@/context/StoreProvider';
import { AnchorButton } from '@/components/ui/Button';
import { Logo } from '@/components/layout/Logo';
import { cn } from '@/lib/cn';

const nav = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us', end: false },
  { to: '/catalogue', label: 'Medicines', end: false },
  { to: '/about#pharmacist', label: 'Pharmacist', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export function SiteHeader() {
  const { config } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative py-1 text-[0.95rem] font-medium transition-colors',
      isActive ? 'text-forest' : 'text-muted hover:text-ink',
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b bg-warm/85 backdrop-blur transition-shadow duration-300',
        scrolled ? 'border-line shadow-soft' : 'border-transparent',
      )}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={cn(
                      'absolute -bottom-0.5 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-forest transition-transform duration-300 ease-calm',
                      isActive && 'scale-x-100',
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <AnchorButton href={`tel:${config.contact.phoneHref}`} size="sm" className="hidden sm:inline-flex">
            <Phone size={16} />
            Call now
          </AnchorButton>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-control text-ink transition-colors hover:bg-sage lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-line bg-warm lg:hidden',
          open ? 'max-h-[26rem]' : 'max-h-0 border-t-transparent',
        )}
        style={{ transition: 'max-height 0.32s cubic-bezier(0.22,0.61,0.36,1)' }}
      >
        <nav className="shell flex flex-col py-3" aria-label="Mobile">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-control px-3 py-3 text-base font-medium transition-colors',
                  isActive ? 'bg-sage text-forest' : 'text-ink hover:bg-sage/60',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <AnchorButton href={`tel:${config.contact.phoneHref}`} className="mt-2">
            <Phone size={17} />
            Call {config.contact.phoneDisplay}
          </AnchorButton>
        </nav>
      </div>
    </header>
  );
}
