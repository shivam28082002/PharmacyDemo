/**
 * ───────────────────────────────────────────────────────────────────────────
 *  CENTRAL STORE CONFIGURATION
 * ───────────────────────────────────────────────────────────────────────────
 *  This is the ONE file an SSLC STARTUP operator edits to rebrand the platform
 *  for a new pharmacy client. Change the values here (or via the in-app Admin
 *  → Store Settings screen, which persists overrides to localStorage) and the
 *  whole website reskins: name, logo, colours, contact details, pharmacist,
 *  licence info and business hours.
 *
 *  IMPORTANT (legal/trust): every value below is clearly-marked DEMO data.
 *  Replace it with VERIFIED client information before going live. Never present
 *  the demo licence or registration numbers as genuine.
 */

export interface DayHours {
  /** null = closed that day */
  open: string | null; // "HH:MM" 24h, ASCII only
  close: string | null; // "HH:MM" 24h, ASCII only
}

export interface StoreConfig {
  isDemo: boolean;
  name: string;
  shortName: string;
  tagline: string;
  establishedYear: number;
  contact: {
    phoneDisplay: string;
    phoneHref: string; // tel: value, ASCII digits only
    whatsapp: string | null; // E.164 digits, null = feature hidden
    email: string;
    addressLines: string[];
    city: string;
    state: string;
    pincode: string;
    mapUrl: string;
  };
  pharmacist: {
    name: string;
    qualification: string;
    registrationNumber: string;
    experienceYears: number;
    photo: string;
  };
  licence: {
    drugLicenceRetail: string;
    drugLicenceWholesale: string | null;
    gstin: string;
    issuingAuthority: string;
  };
  /** 0 = Sunday … 6 = Saturday */
  hours: Record<number, DayHours>;
  brand: {
    /** Hex values; StoreProvider converts to the CSS custom properties. */
    primary: string;
    accent: string;
    sage: string;
    background: string;
    ink: string;
  };
}

export const storeConfig: StoreConfig = {
  isDemo: true,
  name: 'Aarogya Medical Store',
  shortName: 'Aarogya',
  tagline: 'Your Health, Our Priority.',
  establishedYear: 2009,

  contact: {
    phoneDisplay: '+91 98765 43210',
    phoneHref: '+919876543210',
    whatsapp: '919876543210',
    email: 'care@aarogyamedical.example',
    addressLines: ['Shop 4, Sector 18 Market', 'Near Civil Hospital Road'],
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    // Generic India map search — no real address is implied.
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=pharmacy+Sector+18+Noida',
  },

  pharmacist: {
    name: 'Dr. Meera Krishnan',
    qualification: 'B.Pharm, Registered Pharmacist',
    registrationNumber: 'DEMO-UPSPC-00000',
    experienceYears: 14,
    photo:
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=480&q=70',
  },

  licence: {
    drugLicenceRetail: 'DEMO-20B-0000',
    drugLicenceWholesale: 'DEMO-21B-0000',
    gstin: 'DEMO0000000000',
    issuingAuthority: 'State Drugs Controller (sample)',
  },

  // Mon–Sat 9:00–21:30, Sunday 10:00–14:00. Drives the live open/closed status.
  hours: {
    0: { open: '10:00', close: '14:00' },
    1: { open: '09:00', close: '21:30' },
    2: { open: '09:00', close: '21:30' },
    3: { open: '09:00', close: '21:30' },
    4: { open: '09:00', close: '21:30' },
    5: { open: '09:00', close: '21:30' },
    6: { open: '09:00', close: '21:30' },
  },

  brand: {
    primary: '#146B45',
    accent: '#2B9365',
    sage: '#EAF3ED',
    background: '#FAFBF9',
    ink: '#202824',
  },
};
