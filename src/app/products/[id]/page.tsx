import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProductById, PRODUCTS } from '@/data/products';
import { ProductDetailClient } from '@/components/ProductDetailClient';

import fs from 'fs';
import path from 'path';
import { Product } from '@/types';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

function getLiveProduct(id: string): Product | undefined {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    if (fs.existsSync(filePath)) {
      const data: Product[] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      const decoded = decodeURIComponent(id).toLowerCase().trim();
      const match = data.find(
        (p) => p.id.toLowerCase() === decoded || p.code.toLowerCase() === decoded
      );
      if (match) return match;
    }
  } catch {}
  return getProductById(id);
}

function getLiveAllProducts(): Product[] {
  try {
    const filePath = path.join(process.cwd(), 'src', 'data', 'products.json');
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch {}
  return PRODUCTS;
}

export async function generateStaticParams() {
  const all = getLiveAllProducts();
  return all.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getLiveProduct(id);

  if (!product) {
    return {
      title: 'Bangle Not Found | Jai Bhavani Bangles',
    };
  }

  return {
    title: `${product.name} (${product.code}) | Jai Bhavani Bangles`,
    description: `${product.subtitle}. Handcrafted bangle designed by Shruti with silk thread and kundan stones. Available for direct WhatsApp ordering.`,
  };
}

async function ProductContent({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getLiveProduct(id);

  if (!product) {
    notFound();
  }

  const all = getLiveAllProducts();
  const relatedProducts = all
    .filter((p) => p.id !== product.id && (p.category === product.category || p.isFeatured))
    .slice(0, 3);

  return <ProductDetailClient product={product} relatedProducts={relatedProducts} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ivory-50 py-20 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-gold-300 border-t-maroon-800 animate-spin mx-auto" />
            <p className="font-serif text-maroon-950 font-bold text-lg">
              Loading Handcrafted Bangle Details...
            </p>
          </div>
        </div>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
