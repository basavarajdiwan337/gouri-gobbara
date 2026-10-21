export type Language = 'kn' | 'en';

export type ProductCategory =
  | 'agricultural-bulk'
  | 'garden-special'
  | 'soil-conditioner'
  | 'compost-booster';

export interface ProductSpecifications {
  packaging: string;
  form: string;
  suitableCrops: string;
  applicationDosage: string;
  shelfLife: string;
  origin: string;
  composition: string;
  packagingEn?: string;
  formEn?: string;
  suitableCropsEn?: string;
  applicationDosageEn?: string;
  shelfLifeEn?: string;
  originEn?: string;
  compositionEn?: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  nameEn?: string;
  subtitle: string;
  subtitleEn?: string;
  category: ProductCategory;
  categoryName: string;
  categoryNameEn?: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  rating: number;
  reviewCount: number;
  sizes: string[]; // Packaging sizes in Kannada/Default
  sizesEn?: string[]; // Packaging sizes in English
  image: string;
  galleryImages: string[];
  description: string;
  descriptionEn?: string;
  usageInstructions?: string;
  usageInstructionsEn?: string;
  artisanStory: string; // Founder & agricultural research background
  artisanStoryEn?: string;
  specifications: ProductSpecifications;
  stockStatus: 'in_stock' | 'made_to_order' | 'out_of_stock';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  accentColor: string;
}

export interface OrderItem {
  product: Product;
  size: string; // Selected packaging size
  quantity: number;
}

export interface CustomerOrderDetails {
  name: string;
  city: string; // Village / Taluk / City
  phone?: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface ApplicationGuideItem {
  cropOrPlantType: string;
  cropOrPlantTypeEn?: string;
  recommendedDosage: string;
  recommendedDosageEn?: string;
  applicationMethod: string;
  applicationMethodEn?: string;
  timing: string;
  timingEn?: string;
  benefit: string;
  benefitEn?: string;
}
