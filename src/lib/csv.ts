import type { CategoryKey, Medicine } from '@/types';
import { categories } from '@/data/medicines';

const HEADERS = [
  'id',
  'name',
  'brand',
  'composition',
  'category',
  'rx',
  'priceInr',
  'packLabel',
  'stock',
  'reorderLevel',
  'lastUpdated',
] as const;

const validCategory = new Set<string>(categories.map((c) => c.key));

function escapeCell(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function toCsv(medicines: Medicine[]): string {
  const lines = [HEADERS.join(',')];
  for (const m of medicines) {
    lines.push(
      [
        m.id,
        m.name,
        m.brand,
        m.composition,
        m.category,
        m.rx ? 'yes' : 'no',
        String(m.priceInr),
        m.packLabel,
        String(m.stock),
        String(m.reorderLevel),
        m.lastUpdated,
      ]
        .map((c) => escapeCell(String(c)))
        .join(','),
    );
  }
  return lines.join('\n');
}

/** Minimal RFC-4180-ish parser: handles quoted cells, commas and escaped quotes. */
function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const src = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

export interface ParsedCsv {
  medicines: Medicine[];
  errors: string[];
  added: number;
  updated: number;
}

/**
 * Parse an uploaded CSV against the current inventory. Returns a merged list
 * (existing items updated by id, new ones appended) plus row-level errors.
 */
export function parseInventoryCsv(text: string, existing: Medicine[]): ParsedCsv {
  const rows = parseCsvRows(text);
  const errors: string[] = [];
  if (rows.length === 0) {
    return { medicines: existing, errors: ['The file is empty.'], added: 0, updated: 0 };
  }

  const header = rows[0].map((h) => h.trim());
  const idx = (name: string) => header.findIndex((h) => h.toLowerCase() === name.toLowerCase());
  const required = ['name', 'category', 'stock'];
  for (const r of required) {
    if (idx(r) === -1) errors.push(`Missing required column: "${r}".`);
  }
  if (errors.length) return { medicines: existing, errors, added: 0, updated: 0 };

  const byId = new Map(existing.map((m) => [m.id, m]));
  let added = 0;
  let updated = 0;
  let autoId = existing.length + 1;

  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    const get = (name: string) => (idx(name) === -1 ? '' : (cells[idx(name)] ?? '').trim());

    const name = get('name');
    if (!name) {
      errors.push(`Row ${r + 1}: name is blank — skipped.`);
      continue;
    }
    const category = get('category').toLowerCase();
    if (!validCategory.has(category)) {
      errors.push(`Row ${r + 1}: unknown category "${category}" — skipped.`);
      continue;
    }
    const stock = Number(get('stock'));
    const price = Number(get('priceInr') || '0');
    const reorder = Number(get('reorderLevel') || '10');
    if (!Number.isFinite(stock) || stock < 0) {
      errors.push(`Row ${r + 1}: stock must be a number — skipped.`);
      continue;
    }

    const existingId = get('id');
    const id = existingId && byId.has(existingId) ? existingId : `med-${String(autoId++).padStart(4, '0')}`;
    const prior = byId.get(id);

    const record: Medicine = {
      id,
      name,
      brand: get('brand') || prior?.brand || '',
      composition: get('composition') || prior?.composition || '',
      category: category as CategoryKey,
      rx: /^(yes|true|1|rx)$/i.test(get('rx')) || (prior?.rx ?? false),
      priceInr: Number.isFinite(price) ? Math.max(0, Math.round(price)) : (prior?.priceInr ?? 0),
      packLabel: get('packLabel') || prior?.packLabel || '1 unit',
      stock: Math.round(stock),
      reorderLevel: Number.isFinite(reorder) ? Math.max(0, Math.round(reorder)) : 10,
      lastUpdated: new Date().toISOString().slice(0, 10),
    };

    if (prior) updated++;
    else added++;
    byId.set(id, record);
  }

  return { medicines: Array.from(byId.values()), errors, added, updated };
}

export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** A ready-made sample file so an operator can see the exact import format. */
export function sampleImportCsv(): string {
  return [
    HEADERS.join(','),
    'med-0101,Shelcal CT,Torrent,Calcium + Vitamin D3,vitamins,no,135,Strip of 15 tablets,80,25,2026-12-30',
    'med-0102,Montek LC,Sun Pharma,Montelukast + Levocetirizine,prescription,yes,185,Strip of 10 tablets,40,15,2026-12-30',
    'med-0103,Volini Spray,Sun Pharma,Diclofenac Topical Spray,otc,no,235,Can of 100 g,22,10,2026-12-30',
  ].join('\n');
}
