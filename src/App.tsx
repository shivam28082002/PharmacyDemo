import { Routes, Route, Navigate } from 'react-router-dom';
import { ScrollManager } from '@/components/layout/ScrollManager';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { CataloguePage } from '@/pages/CataloguePage';
import { ContactPage } from '@/pages/ContactPage';
import { AdminLayout } from '@/pages/admin/AdminLayout';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { DashboardPage } from '@/pages/admin/DashboardPage';
import { InventoryPage } from '@/pages/admin/InventoryPage';
import { StockPage } from '@/pages/admin/StockPage';
import { SettingsPage } from '@/pages/admin/SettingsPage';
import { LinkButton } from '@/components/ui/Button';

function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-5xl font-bold text-forest">404</p>
      <h1 className="mt-4 text-display-md">We couldn't find that page</h1>
      <p className="mt-3 max-w-sm text-muted">The page may have moved. Let's get you back to the pharmacy.</p>
      <LinkButton to="/" className="mt-7">
        Back to home
      </LinkButton>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="catalogue" element={<CataloguePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="stock" element={<StockPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </>
  );
}
