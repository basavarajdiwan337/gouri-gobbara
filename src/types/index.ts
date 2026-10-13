export type BangleCategory =
  | 'temple-antique'
  | 'royal-kundan'
  | 'bridal-sets'
  | 'meenakari'
  | 'silk-thread-pearl'
  | 'everyday-kada';

export interface BangleSpecifications {
  baseMetal: string;
  plating: string;
  weightGrams: number;
  stoneType: string;
  closureType: string;
  careInstructions: string;
  packageContents: string;
  artisanLocation: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  category: BangleCategory;
  categoryName: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  sizes: string[];
  image: string;
  galleryImages: string[];
  description: string;
  artisanStory: string;
  specifications: BangleSpecifications;
  stockStatus: 'in_stock' | 'made_to_order' | 'limited_edition';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  accentColor: string; // Used for aesthetic styling cards
}

export interface OrderItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface CustomerOrderDetails {
  name: string;
  city: string;
  phone?: string;
  notes?: string;
}

export interface BangleSizeGuideItem {
  indianSize: string;
  diameterInches: string;
  diameterMm: string;
  circumferenceInches: string;
  circumferenceMm: string;
  handFit: string;
}
