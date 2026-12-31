/**
 * Repository / data-access layer.
 *
 * The UI talks ONLY to this module — never to localStorage directly. That
 * boundary is the whole point: to move this demo onto a real Django REST
 * backend later, reimplement these methods as `fetch()` calls (the signatures
 * already return Promises) and nothing in the components has to change.
 *
 * A small artificial delay is included so the UI exercises real loading and
 * empty states, exactly as it would against a network.
 */
import type { Medicine, StockChange } from '@/types';
import type { StoreConfig } from '@/config/storeConfig';
import { seedMedicines } from '@/data/medicines';
import { readKey, writeKey, clearAll } from '@/lib/storage';

const delay = (ms = 220) => new Promise<void>((r) => setTimeout(r, ms));

export type SettingsOverride = Partial<
  Pick<StoreConfig, 'name' | 'shortName' | 'tagline' | 'establishedYear'>
> & {
  contact?: Partial<StoreConfig['contact']>;
  pharmacist?: Partial<StoreConfig['pharmacist']>;
  licence?: Partial<StoreConfig['licence']>;
  brand?: Partial<StoreConfig['brand']>;
};

function loadMedicines(): Medicine[] {
  return readKey<Medicine[]>('medicines', seedMedicines);
}

export const api = {
  async listMedicines(): Promise<Medicine[]> {
    await delay();
    return loadMedicines();
  },

  async saveMedicine(input: Medicine): Promise<Medicine[]> {
    await delay();
    const list = loadMedicines();
    const i = list.findIndex((m) => m.id === input.id);
    const record: Medicine = { ...input, lastUpdated: new Date().toISOString().slice(0, 10) };
    const next = i === -1 ? [record, ...list] : list.map((m) => (m.id === input.id ? record : m));
    writeKey('medicines', next);
    return next;
  },

  async deleteMedicine(id: string): Promise<Medicine[]> {
    await delay();
    const next = loadMedicines().filter((m) => m.id !== id);
    writeKey('medicines', next);
    return next;
  },

  async adjustStock(
    id: string,
    toStock: number,
    note: string,
  ): Promise<{ medicines: Medicine[]; history: StockChange[] }> {
    await delay();
    const list = loadMedicines();
    const target = list.find((m) => m.id === id);
    if (!target) return { medicines: list, history: this.historySync() };
    const from = target.stock;
    const next = list.map((m) =>
      m.id === id ? { ...m, stock: toStock, lastUpdated: new Date().toISOString().slice(0, 10) } : m,
    );
    writeKey('medicines', next);

    const history = this.historySync();
    const entry: StockChange = {
      id: `chg-${Date.now()}`,
      medicineId: id,
      medicineName: target.name,
      from,
      to: toStock,
      at: new Date().toISOString(),
      note: note.trim() || 'Manual stock update',
    };
    const nextHistory = [entry, ...history].slice(0, 60);
    writeKey('history', nextHistory);
    return { medicines: next, history: nextHistory };
  },

  async replaceAll(medicines: Medicine[]): Promise<Medicine[]> {
    await delay(320);
    writeKey('medicines', medicines);
    return medicines;
  },

  async resetToSeed(): Promise<Medicine[]> {
    await delay();
    clearAll();
    writeKey('medicines', seedMedicines);
    return seedMedicines;
  },

  historySync(): StockChange[] {
    return readKey<StockChange[]>('history', []);
  },

  async listHistory(): Promise<StockChange[]> {
    await delay();
    return this.historySync();
  },

  getSettings(): SettingsOverride {
    return readKey<SettingsOverride>('settings', {});
  },

  async saveSettings(patch: SettingsOverride): Promise<SettingsOverride> {
    await delay();
    const next = { ...this.getSettings(), ...patch };
    writeKey('settings', next);
    return next;
  },
};
