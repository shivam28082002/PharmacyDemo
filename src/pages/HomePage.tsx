import { HeroSection } from '@/components/site/HeroSection';
import { TrustSection } from '@/components/site/TrustSection';
import { MedicineCategories } from '@/components/site/MedicineCategories';
import { AboutPharmacy } from '@/components/site/AboutPharmacy';
import { PharmacistProfile } from '@/components/site/PharmacistProfile';
import { StoreDetails } from '@/components/site/StoreDetails';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <MedicineCategories />
      <AboutPharmacy />
      <PharmacistProfile />
      <StoreDetails />
    </>
  );
}
