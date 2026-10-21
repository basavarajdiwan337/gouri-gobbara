import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProductById, PRODUCTS } from '@/data/products';
import { ProductDetailClient } from '@/components/ProductDetailClient';
import { createClient as createServerSupabase } from '@/lib/supabase/server';
import { mapRowToProduct, ProductRow } from '@/lib/product-mapper';
import { Product } from '@/types';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

async function getLiveProduct(id: string): Promise<Product | undefined> {
  const decoded = decodeURIComponent(id).toLowerCase().trim();

  // 1. Try Supabase
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('products')
      .select('*')
      .or(`id.ilike.${decoded},code.ilike.${decoded}`)
      .maybeSingle();

    if (data) {
      return mapRowToProduct(data as unknown as ProductRow);
    }
  } catch {}

  // 2. Read live products.json from disk
  try {
    const fs = await import('fs/promises');
    const path = await import('path');
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    const content = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(content) as Product[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      const match = parsed.find(
        (p) => p.id.toLowerCase() === decoded || p.code.toLowerCase() === decoded
      );
      if (match) return match;
    }
  } catch {}

  // 3. In-memory static fallback
  return getProductById(id);
}

async function getLiveAllProducts(): Promise<Product[]> {
  // 1. Try Supabase
  try {
    const supabase = await createServerSupabase();
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (data && Array.isArray(data) && data.length > 0) {
      return (data as unknown as ProductRow[]).map(mapRowToProduct);
    }
  } catch {}

  // 2. Read live products.json from disk
  try {
    const fs = await import('fs/promises');
    const path = await import('path');
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    const content = await fs.readFile(filePath, 'utf-8');
    const parsed = JSON.parse(content) as Product[];
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {}

  // 3. In-memory static fallback
  return PRODUCTS;
}

export async function generateStaticParams() {
  const all = await getLiveAllProducts();
  return all.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getLiveProduct(id);

  if (!product) {
    return {
      title: 'ಉತ್ಪನ್ನ ಕಂಡುಬಂದಿಲ್ಲ | ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)',
    };
  }

  return {
    title: `${product.name} (${product.code}) | ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)`,
    description: `${product.subtitle}. 100% ನೈಸರ್ಗಿಕ ಸಾವಯವ ಗೊಬ್ಬರ. ಕೃಷಿ ಸಂಶೋಧಕ ಗೌರಿಶಂಕರ ಕರೋಶಿ (ಧಾರವಾಡ). Direct WhatsApp Ordering.`,
    icons: {
      icon: '/images/gouri-gobbara-logo.png',
    },
  };
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getLiveProduct(id);

  if (!product) {
    notFound();
  }

  const all = await getLiveAllProducts();
  const relatedProducts = all
    .filter((p) => p.id !== product.id && (p.category === product.category || p.isFeatured))
    .slice(0, 4);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-soil-50 py-20 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-forest-300 border-t-forest-800 animate-spin mx-auto" />
            <p className="text-soil-900 font-bold text-base">
              ಉತ್ಪನ್ನದ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...
            </p>
          </div>
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
