/**
 * Low-level persistence. Everything the demo "saves" lives in localStorage
 * under a namespaced, versioned key so a store's data survives reloads during
 * a sales presentation. Swapping this file for real HTTP calls is all that a
 * later Django REST backend integration needs to touch — see lib/api.ts.
 */
const NS = 'aarogya.v1';

export function readKey<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`${NS}.${key}`);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeKey<T>(key: string, value: T): void {
  try {
    localStorage.setItem(`${NS}.${key}`, JSON.stringify(value));
  } catch {
    /* storage full or unavailable — demo continues from in-memory state */
  }
}

export function clearAll(): void {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith(`${NS}.`))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* no-op */
  }
}
