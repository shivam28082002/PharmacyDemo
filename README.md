# Aarogya — Premium Pharmacy Website Demo Platform

A reusable, production-quality pharmacy website demo built for **SSLC STARTUP** to
present to Indian medical-store owners and convert them into customers. One
codebase reskins into a fully branded site per store — name, logo, colours,
contact, pharmacist, licence, hours and the medicine catalogue are all
configurable.

> **This is a demo.** Every store, licence and pharmacist detail is clearly
> marked **DEMO** sample data. Replace it with the client's *verified*
> information before any site goes live. Never present an unverified drug
> licence or pharmacist registration number as genuine.

---

## 1. Tech stack

| Layer | Choice |
|------|--------|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Styling | Tailwind CSS 3 (brand tokens via CSS variables) |
| Routing | React Router 6 |
| Icons | lucide-react |
| Data | Mock seed data + a localStorage-backed repository (`src/lib/api.ts`) shaped so a **Django REST** backend can be dropped in later with no component changes |

## 2. Project structure

```
PharmacyDemo/
├─ index.html                 # fonts (Inter + Manrope), meta, favicon
├─ package.json · vite.config.ts · tailwind.config.js · tsconfig.json
├─ public/favicon.svg
└─ src/
   ├─ main.tsx · App.tsx        # entry + router
   ├─ index.css                 # design system + brand CSS variables
   ├─ config/storeConfig.ts     # ← ONE file to rebrand a store
   ├─ data/medicines.ts         # categories + sample catalogue
   ├─ types.ts
   ├─ lib/                      # api (repository), storage, csv, hours, format, cn
   ├─ context/                  # StoreProvider (state + theming + auth), ToastProvider
   ├─ components/
   │  ├─ ui/                    # Button, primitives (Field/Input/Select/Modal/pills…), SmartImage
   │  ├─ layout/                # SiteHeader, SiteFooter, Logo, PublicLayout, DemoRibbon, ScrollManager
   │  ├─ site/                  # Hero, Trust, Categories, About, Pharmacist, StoreDetails, Contact, MedicineCard
   │  └─ admin/                 # AdminSidebar, DashboardStats, InventoryTable, MedicineFormDialog,
   │                           #   StockUpdateForm, StoreSettingsForm, ImportExport
   └─ pages/
      ├─ HomePage · CataloguePage · AboutPage · ContactPage
      └─ admin/ AdminLayout · AdminLoginPage · DashboardPage · InventoryPage · StockPage · SettingsPage
```

## 3. Install

```bash
cd PharmacyDemo
npm install
```

## 4. Run the development server

```bash
npm run dev          # http://localhost:5173
```

## 5. Production build & preview

```bash
npm run build        # type-checks, then builds to dist/   (verified: clean build)
npm run preview      # serves the production build locally
```

## 6. Demo admin login

Open **`/admin`** (also linked as “Store admin” in the footer).

```
Username:  admin
Password:  aarogya123
```

Auth is session-based and demo-only (see `src/context/StoreProvider.tsx`). For a
real deployment, replace it with Django authentication + server-side sessions.

## 7. Rebranding for a new store

Edit `src/config/storeConfig.ts` **or** use **Admin → Store Settings** in the UI
(changes persist to the browser). You can change the store name, short name,
tagline, phone/WhatsApp/email, full address + map, pharmacist details, licence
numbers, business hours and the three brand colours — saved colour changes
recolour the entire site instantly.

## 8. Implemented features

**Public site**
- Homepage: header + responsive nav + Call CTA; hero with a verified "store
  plate" and **live open/closed status computed from configured hours**; trust
  ledger (licence, pharmacist, store, stock freshness); 6 medicine categories;
  about + philosophy; pharmacist profile; store details with grouped hours;
  footer with navigation, contact, legal + medical disclaimer, privacy links.
- Catalogue: live search (name/brand/composition), category filter (deep-linkable
  `?category=`), in-stock/Rx filter, sort, availability pills, Rx handling,
  empty + loading states. Prescription items are shown for reference only — **no
  online purchase of Rx medicines**, no checkout.
- About page: intro, mission & values, credentials (DEMO-marked), facilities,
  pharmacist profile.
- Contact page: phone/email/address, hours, Google Maps embed, WhatsApp link
  (only when configured), validated enquiry form → WhatsApp/email handoff.

**Admin console** (`/admin`)
- Dashboard: medicine records, in-/out-of-stock, last update, store-profile
  completion, "needs attention" list, recent stock activity.
- Inventory: add / edit / delete medicines, search + category + stock filters,
  responsive table/cards, **CSV import** (with a review summary + row errors),
  **CSV export**, and a downloadable sample file.
- Stock: per-item quantity updates with quick steppers, "needs restock"
  quick-pick, and a timestamped **stock change history**.
- Store Settings: full rebranding form + "Reset demo data".

**Quality**
- Custom visual identity (forest-green apothecary direction, Manrope + Inter,
  8px system, one restrained radius, hairline grid — deliberately not templated).
- Toasts, form validation, loading/empty/error states, visible keyboard focus,
  `prefers-reduced-motion` respected, resilient images (branded fallback if a
  photo fails — safe for offline sales calls).
- Verified: clean `tsc` + Vite production build, and an automated
  render pass (Playwright) across all pages at desktop (1440) and mobile (390) —
  **0 console errors, 0 horizontal overflow, admin flow working** on 20 views.

## 9. Limitations / before going live

- **Demo data only.** Replace all DEMO values with verified client details.
- **No real backend.** Data persists to the browser (localStorage). Swap
  `src/lib/api.ts` for Django REST calls — the Promise-based interface already
  matches. Admin auth must move server-side.
- The enquiry form hands off to WhatsApp/email; it does not store submissions.
- Photos are free Unsplash placeholders (hot-linked, lazy-loaded). Replace with
  the store's own licensed photography for production.
- Online dispensing/checkout is intentionally omitted — it requires separate
  legal review and must not be enabled for prescription medicines.

## 10. Third-party sources & licences

- **React, Vite, React Router, Tailwind CSS, lucide-react** — MIT.
- **Fonts:** Inter & Manrope via Google Fonts (Open Font License).
- **Images:** Unsplash (free licence) — placeholders only; attribution not
  required by Unsplash, but replace for production.

---

Built by **SSLC STARTUP**.
