import type { Category, Medicine } from '@/types';

export const categories: Category[] = [
  {
    key: 'prescription',
    label: 'Prescription Medicines',
    blurb: 'Dispensed against a valid doctor prescription, verified in store.',
    icon: 'FileText',
  },
  {
    key: 'otc',
    label: 'OTC Medicines',
    blurb: 'Everyday relief for fever, cold, acidity, pain and allergies.',
    icon: 'Pill',
  },
  {
    key: 'personal-care',
    label: 'Personal Care',
    blurb: 'Skin, oral and daily hygiene essentials from trusted brands.',
    icon: 'Sparkles',
  },
  {
    key: 'vitamins',
    label: 'Vitamins & Supplements',
    blurb: 'Nutrition support, immunity and daily wellness picks.',
    icon: 'Leaf',
  },
  {
    key: 'devices',
    label: 'Healthcare Devices',
    blurb: 'BP monitors, glucometers, thermometers and oximeters.',
    icon: 'Stethoscope',
  },
  {
    key: 'baby-care',
    label: 'Baby Care',
    blurb: 'Gentle care for infants — feeding, hygiene and comfort.',
    icon: 'Baby',
  },
];

export const categoryLabel = (key: string): string =>
  categories.find((c) => c.key === key)?.label ?? key;

/**
 * Sample inventory. Realistic Indian-market brands and compositions, used only
 * as demo seed data. Prescription items (rx: true) are listed for information
 * but never offered for online purchase.
 */
export const seedMedicines: Medicine[] = [
  // ── OTC ──────────────────────────────────────────────────────────────────
  { id: 'med-0001', name: 'Dolo 650', brand: 'Micro Labs', composition: 'Paracetamol 650 mg', category: 'otc', rx: false, priceInr: 34, packLabel: 'Strip of 15 tablets', stock: 180, reorderLevel: 40, lastUpdated: '2026-12-29' },
  { id: 'med-0002', name: 'Crocin Advance', brand: 'GSK', composition: 'Paracetamol 500 mg', category: 'otc', rx: false, priceInr: 30, packLabel: 'Strip of 15 tablets', stock: 95, reorderLevel: 40, lastUpdated: '2026-12-29' },
  { id: 'med-0003', name: 'Digene Gel', brand: 'Abbott', composition: 'Magnesium Hydroxide + Simethicone', category: 'otc', rx: false, priceInr: 120, packLabel: 'Bottle of 200 ml', stock: 46, reorderLevel: 20, lastUpdated: '2026-12-28' },
  { id: 'med-0004', name: 'Cetrizine 10', brand: 'Cipla', composition: 'Cetirizine 10 mg', category: 'otc', rx: false, priceInr: 28, packLabel: 'Strip of 10 tablets', stock: 12, reorderLevel: 25, lastUpdated: '2026-12-27' },
  { id: 'med-0005', name: 'ORS Orange', brand: 'Electral', composition: 'Oral Rehydration Salts', category: 'otc', rx: false, priceInr: 22, packLabel: 'Sachet, 21.8 g', stock: 220, reorderLevel: 50, lastUpdated: '2026-12-29' },
  { id: 'med-0006', name: 'Vicks Action 500', brand: 'P&G', composition: 'Paracetamol + Phenylephrine + Caffeine', category: 'otc', rx: false, priceInr: 48, packLabel: 'Strip of 10 tablets', stock: 0, reorderLevel: 20, lastUpdated: '2026-12-24' },
  { id: 'med-0007', name: 'Benadryl Cough Syrup', brand: 'Johnson & Johnson', composition: 'Diphenhydramine + Ammonium Chloride', category: 'otc', rx: false, priceInr: 115, packLabel: 'Bottle of 100 ml', stock: 38, reorderLevel: 15, lastUpdated: '2026-12-28' },

  // ── Prescription (listed for info only — no online sale) ───────────────────
  { id: 'med-0008', name: 'Azithral 500', brand: 'Alembic', composition: 'Azithromycin 500 mg', category: 'prescription', rx: true, priceInr: 76, packLabel: 'Strip of 5 tablets', stock: 60, reorderLevel: 20, lastUpdated: '2026-12-29' },
  { id: 'med-0009', name: 'Augmentin 625 Duo', brand: 'GSK', composition: 'Amoxicillin 500 mg + Clavulanic Acid 125 mg', category: 'prescription', rx: true, priceInr: 205, packLabel: 'Strip of 10 tablets', stock: 34, reorderLevel: 15, lastUpdated: '2026-12-28' },
  { id: 'med-0010', name: 'Metformin 500 SR', brand: 'USV', composition: 'Metformin Hydrochloride 500 mg', category: 'prescription', rx: true, priceInr: 44, packLabel: 'Strip of 15 tablets', stock: 140, reorderLevel: 40, lastUpdated: '2026-12-29' },
  { id: 'med-0011', name: 'Telma 40', brand: 'Glenmark', composition: 'Telmisartan 40 mg', category: 'prescription', rx: true, priceInr: 128, packLabel: 'Strip of 15 tablets', stock: 18, reorderLevel: 25, lastUpdated: '2026-12-27' },
  { id: 'med-0012', name: 'Thyronorm 50 mcg', brand: 'Abbott', composition: 'Thyroxine Sodium 50 mcg', category: 'prescription', rx: true, priceInr: 162, packLabel: 'Bottle of 120 tablets', stock: 0, reorderLevel: 10, lastUpdated: '2026-12-22' },
  { id: 'med-0013', name: 'Pan 40', brand: 'Alkem', composition: 'Pantoprazole 40 mg', category: 'prescription', rx: true, priceInr: 138, packLabel: 'Strip of 15 tablets', stock: 72, reorderLevel: 25, lastUpdated: '2026-12-29' },

  // ── Personal Care ──────────────────────────────────────────────────────────
  { id: 'med-0014', name: 'Dettol Antiseptic Liquid', brand: 'Reckitt', composition: 'Chloroxylenol 4.8% w/v', category: 'personal-care', rx: false, priceInr: 99, packLabel: 'Bottle of 125 ml', stock: 84, reorderLevel: 20, lastUpdated: '2026-12-29' },
  { id: 'med-0015', name: 'Sebamed Cleanser', brand: 'Sebamed', composition: 'pH 5.5 Cleansing Base', category: 'personal-care', rx: false, priceInr: 465, packLabel: 'Bottle of 200 ml', stock: 16, reorderLevel: 8, lastUpdated: '2026-12-26' },
  { id: 'med-0016', name: 'Colgate Total', brand: 'Colgate', composition: 'Fluoride Toothpaste', category: 'personal-care', rx: false, priceInr: 110, packLabel: 'Tube of 120 g', stock: 130, reorderLevel: 30, lastUpdated: '2026-12-29' },

  // ── Vitamins & Supplements ─────────────────────────────────────────────────
  { id: 'med-0017', name: 'Shelcal 500', brand: 'Torrent', composition: 'Calcium Carbonate + Vitamin D3', category: 'vitamins', rx: false, priceInr: 118, packLabel: 'Strip of 15 tablets', stock: 90, reorderLevel: 25, lastUpdated: '2026-12-29' },
  { id: 'med-0018', name: 'Neurobion Forte', brand: 'Procter & Gamble', composition: 'Vitamin B-Complex', category: 'vitamins', rx: false, priceInr: 42, packLabel: 'Strip of 30 tablets', stock: 7, reorderLevel: 20, lastUpdated: '2026-12-27' },
  { id: 'med-0019', name: 'Limcee Vitamin C', brand: 'Abbott', composition: 'Ascorbic Acid 500 mg', category: 'vitamins', rx: false, priceInr: 36, packLabel: 'Strip of 15 tablets', stock: 160, reorderLevel: 30, lastUpdated: '2026-12-29' },
  { id: 'med-0020', name: 'Zincovit', brand: 'Apex', composition: 'Multivitamin + Zinc', category: 'vitamins', rx: false, priceInr: 108, packLabel: 'Strip of 15 tablets', stock: 54, reorderLevel: 20, lastUpdated: '2026-12-28' },

  // ── Healthcare Devices ─────────────────────────────────────────────────────
  { id: 'med-0021', name: 'Omron HEM-7120', brand: 'Omron', composition: 'Automatic BP Monitor', category: 'devices', rx: false, priceInr: 1899, packLabel: 'Single unit', stock: 9, reorderLevel: 4, lastUpdated: '2026-12-28' },
  { id: 'med-0022', name: 'Accu-Chek Instant', brand: 'Roche', composition: 'Blood Glucose Monitor', category: 'devices', rx: false, priceInr: 999, packLabel: 'Single unit', stock: 11, reorderLevel: 5, lastUpdated: '2026-12-29' },
  { id: 'med-0023', name: 'Dr Trust Pulse Oximeter', brand: 'Dr Trust', composition: 'Fingertip SpO2 Monitor', category: 'devices', rx: false, priceInr: 1299, packLabel: 'Single unit', stock: 0, reorderLevel: 4, lastUpdated: '2026-12-20' },
  { id: 'med-0024', name: 'Dr Morepen Thermometer', brand: 'Dr Morepen', composition: 'Digital Thermometer', category: 'devices', rx: false, priceInr: 199, packLabel: 'Single unit', stock: 40, reorderLevel: 12, lastUpdated: '2026-12-29' },

  // ── Baby Care ──────────────────────────────────────────────────────────────
  { id: 'med-0025', name: 'Pampers Pants (M)', brand: 'P&G', composition: 'Diaper Pants, Medium', category: 'baby-care', rx: false, priceInr: 699, packLabel: 'Pack of 44', stock: 28, reorderLevel: 10, lastUpdated: '2026-12-29' },
  { id: 'med-0026', name: 'Johnson Baby Lotion', brand: 'Johnson & Johnson', composition: 'Baby Moisturising Lotion', category: 'baby-care', rx: false, priceInr: 165, packLabel: 'Bottle of 200 ml', stock: 52, reorderLevel: 15, lastUpdated: '2026-12-28' },
  { id: 'med-0027', name: 'Himalaya Baby Powder', brand: 'Himalaya', composition: 'Natural Baby Powder', category: 'baby-care', rx: false, priceInr: 145, packLabel: 'Bottle of 200 g', stock: 6, reorderLevel: 12, lastUpdated: '2026-12-26' },
  { id: 'med-0028', name: 'Dexolac Stage 1', brand: 'Danone', composition: 'Infant Formula (0-6 months)', category: 'baby-care', rx: false, priceInr: 420, packLabel: 'Tin of 400 g', stock: 14, reorderLevel: 6, lastUpdated: '2026-12-29' },
];
