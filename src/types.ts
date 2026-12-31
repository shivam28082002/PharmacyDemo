export type CategoryKey =
  | 'prescription'
  | 'otc'
  | 'personal-care'
  | 'vitamins'
  | 'devices'
  | 'baby-care';

export interface Category {
  key: CategoryKey;
  label: string;
  blurb: string;
  /** lucide-react icon name, resolved in the UI */
  icon: string;
}

export interface Medicine {
  id: string; // ASCII id, safe to round-trip through forms/CSV
  name: string;
  brand: string;
  composition: string;
  category: CategoryKey;
  /** true = prescription-only; the catalogue never sells these online */
  rx: boolean;
  priceInr: number;
  packLabel: string;
  stock: number;
  reorderLevel: number;
  /** ISO date (YYYY-MM-DD) of the last stock update */
  lastUpdated: string;
}

export type Availability = 'in-stock' | 'low-stock' | 'out-of-stock';

export interface StockChange {
  id: string;
  medicineId: string;
  medicineName: string;
  from: number;
  to: number;
  at: string; // ISO timestamp
  note: string;
}
