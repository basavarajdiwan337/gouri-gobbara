import { Product, ProductCategory, ProductSpecifications } from '@/types';

export interface ProductRow {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: string;
  category_name: string;
  original_price: number | string;
  discounted_price: number | string;
  discount_percent: number;
  rating: number | string;
  review_count: number;
  sizes: string[];
  image: string;
  gallery_images: string[];
  description: string;
  usage_instructions?: string;
  artisan_story: string;
  specifications: Record<string, unknown>;
  stock_status: string;
  is_best_seller: boolean;
  is_new_arrival: boolean;
  is_featured: boolean;
  accent_color: string;
  created_at?: string;
  updated_at?: string;
}

export function mapRowToProduct(row: ProductRow): Product {
  const origPrice = typeof row.original_price === 'string' ? parseFloat(row.original_price) : row.original_price;
  const discPrice = typeof row.discounted_price === 'string' ? parseFloat(row.discounted_price) : row.discounted_price;
  const ratingNum = typeof row.rating === 'string' ? parseFloat(row.rating) : (row.rating || 5.0);

  const rawSpecs = row.specifications || {};

  const specifications: ProductSpecifications = {
    packaging: (rawSpecs.packaging as string) || '40 kg Heavy-Duty Moisture-Proof HDPE Sack',
    form: (rawSpecs.form as string) || 'Granular Aerobic Composted Solid',
    suitableCrops: (rawSpecs.suitableCrops as string) || 'ಕಬ್ಬು, ಹತ್ತಿ, ಭತ್ತ, ಜೋಳ, ತರಕಾರಿಗಳು, ದಾಳಿಂಬೆ, ಮಾವು, ಬಾಳೆ ತೋಟಗಳು',
    applicationDosage: (rawSpecs.applicationDosage as string) || '10 - 15 ಚೀಲಗಳು ಪ್ರತಿ ಎಕರೆಗೆ',
    shelfLife: (rawSpecs.shelfLife as string) || 'ತಯಾರಿಸಿದ ದಿನಾಂಕದಿಂದ 12 ತಿಂಗಳು',
    origin: (rawSpecs.origin as string) || 'ಧಾರವಾಡ, ಕರ್ನಾಟಕ (Dharwad, Karnataka)',
    composition: (rawSpecs.composition as string) || 'ದೇಶಿ ಹಸುವಿನ ಸಗಣಿ, ಕಾಂಪೋಸ್ಟ್, ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಾಣುಜೀವಿಗಳ ಸಮೂಹ, ಸಾವಯವ ಇಂಗಾಲ',
  };

  return {
    id: row.id,
    code: row.code,
    name: row.name,
    subtitle: row.subtitle,
    category: row.category as ProductCategory,
    categoryName: row.category_name,
    originalPrice: origPrice,
    discountedPrice: discPrice,
    discountPercent: row.discount_percent,
    rating: ratingNum,
    reviewCount: row.review_count,
    sizes: row.sizes && row.sizes.length > 0 ? row.sizes : ['40 kg HDPE Sack'],
    image: row.image,
    galleryImages: row.gallery_images && row.gallery_images.length > 0 ? row.gallery_images : [row.image],
    description: row.description,
    usageInstructions: row.usage_instructions,
    artisanStory: row.artisan_story || 'ಗೌರಿಶಂಕರ ಕರೋಶಿ (ಧಾರವಾಡ) ಅವರ ನೈಸರ್ಗಿಕ ಕೃಷಿ ಸಂಶೋಧನೆ ಮತ್ತು ರೈತನಿಂದ ರೈತನಿಗೆ ಪರಿಕಲ್ಪನೆ.',
    specifications,
    stockStatus: (row.stock_status as 'in_stock' | 'made_to_order' | 'out_of_stock') || 'in_stock',
    isBestSeller: !!row.is_best_seller,
    isNewArrival: !!row.is_new_arrival,
    isFeatured: !!row.is_featured,
    accentColor: row.accent_color || '#15803d',
  };
}

export function mapProductToRow(prod: Product): ProductRow {
  return {
    id: prod.id,
    code: prod.code.trim().toUpperCase(),
    name: prod.name.trim(),
    subtitle: prod.subtitle.trim(),
    category: prod.category,
    category_name: prod.categoryName,
    original_price: prod.originalPrice,
    discounted_price: prod.discountedPrice,
    discount_percent: prod.discountPercent,
    rating: prod.rating || 5.0,
    review_count: prod.reviewCount || 0,
    sizes: prod.sizes && prod.sizes.length > 0 ? prod.sizes : ['40 kg HDPE Sack'],
    image: prod.image,
    gallery_images: prod.galleryImages && prod.galleryImages.length > 0 ? prod.galleryImages : [prod.image],
    description: prod.description,
    usage_instructions: prod.usageInstructions,
    artisan_story: prod.artisanStory,
    specifications: prod.specifications as unknown as Record<string, unknown>,
    stock_status: prod.stockStatus || 'in_stock',
    is_best_seller: !!prod.isBestSeller,
    is_new_arrival: !!prod.isNewArrival,
    is_featured: !!prod.isFeatured,
    accent_color: prod.accentColor || '#15803d',
  };
}
