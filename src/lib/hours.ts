import type { DayHours, StoreConfig } from '@/config/storeConfig';

export interface OpenStatus {
  isOpen: boolean;
  /** Short human line, e.g. "Open until 9:30 PM" or "Opens at 9:00 AM" */
  label: string;
  /** Longer detail for tooltips / status rows */
  detail: string;
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function to12h(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

/**
 * Compute live open/closed status from configured timings.
 * Pass `now` for deterministic tests; defaults to the current time.
 */
export function getOpenStatus(hours: StoreConfig['hours'], now: Date = new Date()): OpenStatus {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const today: DayHours | undefined = hours[day];

  if (today && today.open && today.close) {
    const openM = toMinutes(today.open);
    const closeM = toMinutes(today.close);
    if (mins >= openM && mins < closeM) {
      return {
        isOpen: true,
        label: `Open until ${to12h(today.close)}`,
        detail: `Open now — closes at ${to12h(today.close)} today.`,
      };
    }
    if (mins < openM) {
      return {
        isOpen: false,
        label: `Opens at ${to12h(today.open)}`,
        detail: `Closed now — opens today at ${to12h(today.open)}.`,
      };
    }
  }

  // Closed for the rest of today — find the next open day.
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = hours[d];
    if (h && h.open) {
      const when = i === 1 ? 'tomorrow' : DAY_NAMES[d];
      return {
        isOpen: false,
        label: `Opens ${when} at ${to12h(h.open)}`,
        detail: `Closed now — next open ${when} at ${to12h(h.open)}.`,
      };
    }
  }

  return { isOpen: false, label: 'Temporarily closed', detail: 'Closed. Please check back soon.' };
}

/** Group consecutive days with identical hours into readable rows. */
export function summariseHours(hours: StoreConfig['hours']): Array<{ days: string; time: string }> {
  const order = [1, 2, 3, 4, 5, 6, 0]; // Mon-first for display
  const rows: Array<{ days: string; time: string }> = [];
  let runStart = 0;

  const timeOf = (d: number): string => {
    const h = hours[d];
    if (!h || !h.open || !h.close) return 'Closed';
    return `${to12h(h.open)} - ${to12h(h.close)}`;
  };

  while (runStart < order.length) {
    let runEnd = runStart;
    const t = timeOf(order[runStart]);
    while (runEnd + 1 < order.length && timeOf(order[runEnd + 1]) === t) runEnd++;
    const first = DAY_NAMES[order[runStart]].slice(0, 3);
    const last = DAY_NAMES[order[runEnd]].slice(0, 3);
    rows.push({ days: runStart === runEnd ? first : `${first} - ${last}`, time: t });
    runStart = runEnd + 1;
  }
  return rows;
}
