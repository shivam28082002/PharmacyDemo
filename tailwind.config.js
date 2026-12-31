/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette (pinned by the brief) — referenced via CSS variables
        // so a single store config can retheme the whole platform at runtime.
        forest: 'rgb(var(--brand-primary) / <alpha-value>)',
        emerald2: 'rgb(var(--brand-accent) / <alpha-value>)',
        sage: 'rgb(var(--brand-sage) / <alpha-value>)',
        warm: 'rgb(var(--brand-bg) / <alpha-value>)',
        ink: 'rgb(var(--brand-ink) / <alpha-value>)',
        muted: 'rgb(var(--brand-muted) / <alpha-value>)',
        line: 'rgb(var(--brand-line) / <alpha-value>)',
        surface: 'rgb(var(--brand-surface) / <alpha-value>)',
        danger: 'rgb(var(--brand-danger) / <alpha-value>)',
        warning: 'rgb(var(--brand-warning) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // A deliberate type scale (roughly a 1.2 minor-third at the top end)
        'display-xl': ['clamp(2.6rem, 5vw, 3.9rem)', { lineHeight: '1.03', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2rem, 3.6vw, 2.85rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.6rem, 2.6vw, 2.1rem)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
      },
      borderRadius: {
        // One restrained radius scale — no pill-everything.
        card: '0.75rem',
        control: '0.5rem',
      },
      boxShadow: {
        plate: '0 1px 2px rgb(32 40 36 / 0.04), 0 12px 32px -12px rgb(20 107 69 / 0.22)',
        soft: '0 1px 2px rgb(32 40 36 / 0.05), 0 1px 1px rgb(32 40 36 / 0.03)',
        lift: '0 8px 28px -14px rgb(32 40 36 / 0.25)',
      },
      maxWidth: {
        shell: '75rem',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
