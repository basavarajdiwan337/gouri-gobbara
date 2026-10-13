import { Product, BangleSizeGuideItem, BangleCategory } from '@/types';

export interface CategoryInfo {
  id: BangleCategory;
  name: string;
  tagline: string;
  description: string;
  badge: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'temple-antique',
    name: 'Antique Lotus Kundan',
    tagline: 'Hand-Detailed Lotus Bangles',
    description: 'Handcrafted 4-piece set designed by Shruti with ruby-pink lotus petals, green enamel accents, and antique gold finish.',
    badge: 'Popular Set',
    image: '/images/products/images1.jpg',
  },
  {
    id: 'silk-thread-pearl',
    name: 'Gulabi Silk & Mirror Work',
    tagline: 'Hand-Wrapped Silk Bangles',
    description: 'Fine silk thread wrapped bangles embellished by hand with golden floral kundan and diamond mirrors.',
    badge: 'Trending Design',
    image: '/images/products/images2.jpg',
  },
  {
    id: 'bridal-sets',
    name: 'Navrang Festive Silk Stack',
    tagline: 'Festive Multi-Color Kundan Vines',
    description: 'Complete 12-bangle rainbow silk stack handcrafted by Shruti with delicate gold kundan creeper vines.',
    badge: 'Festive Stack',
    image: '/images/products/images3.jpg',
  },
];

import initialProducts from './products.json';

export const PRODUCTS: Product[] = initialProducts as Product[];

export const BANGLE_SIZE_GUIDE: BangleSizeGuideItem[] = [
  {
    indianSize: '2.2 (2-2)',
    diameterInches: '2.125 in',
    diameterMm: '54.0 mm',
    circumferenceInches: '6.67 in',
    circumferenceMm: '169.5 mm',
    handFit: 'Petite / Extra Small Hands',
  },
  {
    indianSize: '2.4 (2-4)',
    diameterInches: '2.250 in',
    diameterMm: '57.2 mm',
    circumferenceInches: '7.06 in',
    circumferenceMm: '179.3 mm',
    handFit: 'Small to Medium Hands (Most Popular)',
  },
  {
    indianSize: '2.6 (2-6)',
    diameterInches: '2.375 in',
    diameterMm: '60.3 mm',
    circumferenceInches: '7.46 in',
    circumferenceMm: '189.5 mm',
    handFit: 'Medium to Regular Hands (Standard)',
  },
  {
    indianSize: '2.8 (2-8)',
    diameterInches: '2.500 in',
    diameterMm: '63.5 mm',
    circumferenceInches: '7.85 in',
    circumferenceMm: '199.4 mm',
    handFit: 'Large / Broad Hands',
  },
  {
    indianSize: '2.10 (2-10)',
    diameterInches: '2.625 in',
    diameterMm: '66.7 mm',
    circumferenceInches: '8.24 in',
    circumferenceMm: '209.3 mm',
    handFit: 'Extra Large / Broad Palms',
  },
];

export const STORE_CONTACT = {
  storeName: 'Jai Bhavani Bangles',
  owner: 'Shruti',
  tagline: 'Handcrafted Bangle Designs by Shruti',
  phone: '+91 95355 75772',
  whatsappNumber: '919535575772', // Digits only for wa.me link
  instagramHandle: 'jaibhavani_handmadejewelry',
  instagramUrl: 'https://www.instagram.com/jaibhavani_handmadejewelry',
  email: 'orders@jaibhavanijewelry.com',
  address: 'Handcrafted with love by Shruti • Orders shipped across India',
  operatingHours: 'Monday – Saturday: 10:00 AM to 8:00 PM (IST)',
  shippingNote: 'Custom handmade orders dispatched via express courier across India',
};

export function getProductById(id: string): Product | undefined {
  if (!id) return undefined;
  try {
    const decoded = decodeURIComponent(id).toLowerCase().trim();
    return PRODUCTS.find(
      (p) => p.id.toLowerCase() === decoded || p.code.toLowerCase() === decoded
    );
  } catch {
    const raw = id.toLowerCase().trim();
    return PRODUCTS.find(
      (p) => p.id.toLowerCase() === raw || p.code.toLowerCase() === raw
    );
  }
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.isFeatured);
}

export function getProductsByCategory(category: BangleCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function searchProducts(query: string, category?: string): Product[] {
  const q = query.toLowerCase().trim();
  return PRODUCTS.filter((p) => {
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q);
    const matchesCategory = !category || category === 'all' || p.category === category;
    return matchesQuery && matchesCategory;
  });
}
