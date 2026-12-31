import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';
import type { Medicine, StockChange } from '@/types';
import { storeConfig, type StoreConfig } from '@/config/storeConfig';
import { api, type SettingsOverride } from '@/lib/api';

/** "#146B45" -> "20 107 69" for the rgb(var(--x) / a) tokens. */
function hexToChannels(hex: string): string | null {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const int = parseInt(m[1], 16);
  return `${(int >> 16) & 255} ${(int >> 8) & 255} ${int & 255}`;
}

function mergeConfig(base: StoreConfig, patch: SettingsOverride): StoreConfig {
  return {
    ...base,
    name: patch.name ?? base.name,
    shortName: patch.shortName ?? base.shortName,
    tagline: patch.tagline ?? base.tagline,
    establishedYear: patch.establishedYear ?? base.establishedYear,
    contact: { ...base.contact, ...patch.contact },
    pharmacist: { ...base.pharmacist, ...patch.pharmacist },
    licence: { ...base.licence, ...patch.licence },
    brand: { ...base.brand, ...patch.brand },
  };
}

interface StoreContextValue {
  config: StoreConfig;
  medicines: Medicine[];
  history: StockChange[];
  loading: boolean;
  // inventory actions
  saveMedicine: (m: Medicine) => Promise<void>;
  deleteMedicine: (id: string) => Promise<void>;
  adjustStock: (id: string, toStock: number, note: string) => Promise<void>;
  importMedicines: (merged: Medicine[]) => Promise<void>;
  resetDemo: () => Promise<void>;
  // settings
  updateSettings: (patch: SettingsOverride) => Promise<void>;
  // auth
  isAuthed: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

// Demo-only credentials. Documented in the README and the login screen.
const DEMO_USER = 'admin';
const DEMO_PASS = 'aarogya123';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SettingsOverride>(() => api.getSettings());
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [history, setHistory] = useState<StockChange[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAuthed, setIsAuthed] = useState<boolean>(
    () => sessionStorage.getItem('aarogya.auth') === '1',
  );

  const config = useMemo(() => mergeConfig(storeConfig, settings), [settings]);

  // Apply brand colours to CSS custom properties before paint (no flash).
  useLayoutEffect(() => {
    const root = document.documentElement;
    const map: Array<[keyof StoreConfig['brand'], string]> = [
      ['primary', '--brand-primary'],
      ['accent', '--brand-accent'],
      ['sage', '--brand-sage'],
      ['background', '--brand-bg'],
      ['ink', '--brand-ink'],
    ];
    for (const [k, cssVar] of map) {
      const ch = hexToChannels(config.brand[k]);
      if (ch) root.style.setProperty(cssVar, ch);
    }
  }, [config.brand]);

  // Initial hydrate from the data layer.
  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      const [m, h] = await Promise.all([api.listMedicines(), api.listHistory()]);
      if (!active) return;
      setMedicines(m);
      setHistory(h);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  const saveMedicine = useCallback(async (m: Medicine) => {
    setMedicines(await api.saveMedicine(m));
  }, []);

  const deleteMedicine = useCallback(async (id: string) => {
    setMedicines(await api.deleteMedicine(id));
  }, []);

  const adjustStock = useCallback(async (id: string, toStock: number, note: string) => {
    const res = await api.adjustStock(id, toStock, note);
    setMedicines(res.medicines);
    setHistory(res.history);
  }, []);

  const importMedicines = useCallback(async (merged: Medicine[]) => {
    setMedicines(await api.replaceAll(merged));
  }, []);

  const resetDemo = useCallback(async () => {
    setMedicines(await api.resetToSeed());
    setHistory([]);
    setSettings({});
  }, []);

  const updateSettings = useCallback(async (patch: SettingsOverride) => {
    const next = await api.saveSettings(patch);
    setSettings(next);
  }, []);

  const login = useCallback((username: string, password: string): boolean => {
    const ok = username.trim() === DEMO_USER && password === DEMO_PASS;
    if (ok) {
      sessionStorage.setItem('aarogya.auth', '1');
      setIsAuthed(true);
    }
    return ok;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('aarogya.auth');
    setIsAuthed(false);
  }, []);

  const value: StoreContextValue = {
    config,
    medicines,
    history,
    loading,
    saveMedicine,
    deleteMedicine,
    adjustStock,
    importMedicines,
    resetDemo,
    updateSettings,
    isAuthed,
    login,
    logout,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
