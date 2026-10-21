import { Hero } from '@/components/Hero';
import { CategoriesSection } from '@/components/CategoriesSection';
import { CatalogSection } from '@/components/CatalogSection';
import { CraftsmanshipSection } from '@/components/CraftsmanshipSection';
import { WhatsAppOrderBanner } from '@/components/WhatsAppOrderBanner';
import { TestimonialsSection } from '@/components/TestimonialsSection';

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* 1. Hero Showcase */}
      <Hero />

      {/* 2. Featured Organic Manure Categories */}
      <CategoriesSection />

      {/* 3. Masterpiece Catalog & Interactive Filter Grid */}
      <CatalogSection />

      {/* 4. 4-Step Karigar Craftsmanship Process */}
      <CraftsmanshipSection />

      {/* 5. Direct WhatsApp Order Protocol Banner */}
      <WhatsAppOrderBanner />

      {/* 6. Customer Reviews & Praise */}
      <TestimonialsSection />
    </div>
  );
}
