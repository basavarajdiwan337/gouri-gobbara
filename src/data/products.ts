import { Product, ProductCategory, ApplicationGuideItem, Language } from '@/types';
import initialProducts from './products.json';

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  nameEn: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  badge: string;
  badgeEn: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'agricultural-bulk',
    name: 'ಕೃಷಿ ಸಾವಯವ ಗೊಬ್ಬರ (Farm Scale)',
    nameEn: 'Farm Scale Organic Manure',
    tagline: '40 kg Heavy-Duty Sacks',
    taglineEn: '40 kg Heavy-Duty Sacks',
    description: 'ಕಬ್ಬು, ಹತ್ತಿ, ಭತ್ತ ಹಾಗೂ ತೋಟಗಾರಿಕಾ ಬೆಳೆಗಳಿಗೆ ಅಧಿಕ ಇಳುವರಿ ಮತ್ತು ಕಡಿಮೆ ನೀರಿನ ಅವಶ್ಯಕತೆಯ ಸಾವಯವ ಗೊಬ್ಬರ.',
    descriptionEn: 'High-yield, water-conserving organic manure formulated for commercial crops including sugarcane, cotton, paddy, and orchards.',
    badge: 'ರೈತರ ನೆಚ್ಚಿನ ಆಯ್ಕೆ',
    badgeEn: 'Farmer Favorite',
    image: '/images/bag.jpg',
  },
  {
    id: 'garden-special',
    name: 'ಗೌರಿ ಗಾರ್ಡನ್ (Home & Terrace)',
    nameEn: 'Home & Terrace Garden',
    tagline: '5 kg Eco-Friendly Handle Bag',
    taglineEn: '5 kg Eco-Friendly Handle Bag',
    description: 'ಮನೆ ಹಾಗೂ ಟೆರೇಸ್ ಕುಂಡಗಳ ಗಿಡಗಳಿಗೆ ಸಮೃದ್ಧ ಚಿಗುರು, ದಪ್ಪ ಕಾಂಡ, ಗಾಢ ಹಸಿರು ಮತ್ತು ರೋಗನಿರೋಧಕ ಶಕ್ತಿ ನೀಡುವ ಪೌಷ್ಟಿಕ ಗೊಬ್ಬರ.',
    descriptionEn: 'Enriched natural plant food designed for terrace pots and ornamental plants to produce dense foliage, vibrant blooms, and sturdy roots.',
    badge: 'ಗಾರ್ಡನ್ ಸ್ಪೆಷಲ್',
    badgeEn: 'Garden Special',
    image: '/images/bag.jpg',
  },
  {
    id: 'soil-conditioner',
    name: 'ಮಣ್ಣು ಪುನಶ್ಚೇತನ (Soil Conditioner)',
    nameEn: 'Soil Rejuvenator & Matrix',
    tagline: '25 kg Disease Shield Matrix',
    taglineEn: '25 kg Disease Shield Matrix',
    description: 'ಬೇರು ಕೊಳೆತ ಮತ್ತು ಸೊರಗು ರೋಗಗಳಿಂದ ರಕ್ಷಣೆ ನೀಡಿ, ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲ ಮತ್ತು ತೇವಾಂಶ ಧಾರಣ ಶಕ್ತಿಯನ್ನು ಹೆಚ್ಚಿಸುತ್ತದೆ.',
    descriptionEn: 'Bio-fungicidal conditioner suppressing soil-borne fungal pathogens while rebuilding soil organic carbon and water-holding capacity.',
    badge: 'ಬೇರು ಸಂರಕ್ಷಣೆ',
    badgeEn: 'Root Protection',
    image: '/images/bag.jpg',
  },
  {
    id: 'compost-booster',
    name: 'ಜೈವಿಕ ಗೊಬ್ಬರ (Bio-Enricher)',
    nameEn: 'Bio-Enricher Catalyst',
    tagline: '10 kg Microbial Catalyst',
    taglineEn: '10 kg Microbial Catalyst',
    description: 'ಮಣ್ಣಿನಲ್ಲಿರುವ ನಿಷ್ಕ್ರಿಯ ಪೋಷಕಾಂಶಗಳನ್ನು ಕರಗಿಸಿ ಬೇರುಗಳಿಗೆ ವೇಗವಾಗಿ ಒದಗಿಸುವ ಸಕ್ರಿಯ ಸೂಕ್ಷ್ಮಾಣುಜೀವಿಗಳ ಕಾಂಪೋಸ್ಟ್.',
    descriptionEn: 'High-density beneficial starter culture activating locked soil phosphorus and micronutrients for vigorous root absorption.',
    badge: 'ಸೂಕ್ಷ್ಮಾಣು ಸಿನರ್ಜಿ',
    badgeEn: 'Microbial Synergy',
    image: '/images/bag.jpg',
  },
];

export const PRODUCTS: Product[] = initialProducts as unknown as Product[];

export const APPLICATION_GUIDE: ApplicationGuideItem[] = [
  {
    cropOrPlantType: 'ಕೃಷಿ ಕ್ಷೇತ್ರ ಬೆಳೆಗಳು (ಕಬ್ಬು, ಹತ್ತಿ, ಜೋಳ, ಭತ್ತ)',
    cropOrPlantTypeEn: 'Commercial Field Crops (Sugarcane, Cotton, Maize, Paddy)',
    recommendedDosage: '10 - 15 ಚೀಲಗಳು (40 kg) ಪ್ರತಿ ಎಕರೆಗೆ',
    recommendedDosageEn: '10 - 15 Sacks (40 kg each) per acre',
    applicationMethod: 'ಬಿತ್ತನೆ ಪೂರ್ವ ಭೂಮಿ ಹಸನ ಮಾಡುವಾಗ ಅಥವಾ ಬೆಳೆಗಳ ಸಾಲಿನ ನಡುವೆ ಮಣ್ಣಿನಲ್ಲಿ ಬೆರೆಸುವುದು',
    applicationMethodEn: 'Broadcast during field preparation or apply along root furrows before light irrigation',
    timing: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಅಥವಾ ಬೆಳವಣಿಗೆಯ ಆರಂಭಿಕ ಹಂತದಲ್ಲಿ (30-45 ದಿನ)',
    timingEn: 'Prior to sowing/planting or early vegetative phase (30-45 days)',
    benefit: 'ಕಡಿಮೆ ನೀರಿನ ಬಳಕೆ, ಬೇರುಗಳ ಆಳವಾದ ಇಳಿಕೆ ಮತ್ತು 20-30% ಅಧಿಕ ಇಳುವರಿ',
    benefitEn: 'Reduces water demand, encourages deeper rooting, and yields 20-30% more produce',
  },
  {
    cropOrPlantType: 'ಹಣ್ಣಿನ ತೋಟಗಳು (ದಾಳಿಂಬೆ, ಮಾವು, ಬಾಳೆ, ಅಡಿಕೆ)',
    cropOrPlantTypeEn: 'Fruit Orchards & Plantations (Pomegranate, Mango, Banana, Arecanut)',
    recommendedDosage: '2 - 3 ಕೆಜಿ ಪ್ರತಿ ಗಿಡ/ಮರಕ್ಕೆ (ಅಥವಾ 10-12 ಚೀಲ/ಎಕರೆ)',
    recommendedDosageEn: '2 - 3 kg per tree (or 10-12 sacks per acre)',
    applicationMethod: 'ಮರದ ಬುಡದ ಸುತ್ತಲೂ ಉಂಗುರಾಕಾರದಲ್ಲಿ ಹರಡಿ ಮಣ್ಣು ಮುಚ್ಚುವುದು',
    applicationMethodEn: 'Ring-apply along the tree drip line and cover lightly with topsoil',
    timing: 'ಹೂವು ಬಿಡುವ ಮುನ್ನ ಮತ್ತು ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ',
    timingEn: 'Pre-flowering and fruit-set stages',
    benefit: 'ಬೇರು ಕೊಳೆತ ರೋಗ ನಿಯಂತ್ರಣ, ಕಾಯಿ ಉದುರುವಿಕೆ ತಡೆ ಹಾಗೂ ಹಣ್ಣಿನ ಗುಣಮಟ್ಟ ವೃದ್ಧಿ',
    benefitEn: 'Suppresses root rot, minimizes premature fruit drop, and improves fruit size & sweetness',
  },
  {
    cropOrPlantType: 'ತರಕಾರಿ ಹಾಗೂ ಸಾಂಬಾರ ಬೆಳೆಗಳು (ಶುಂಠಿ, ಅರಿಶಿನ, ಮೆಣಸಿನಕಾಯಿ)',
    cropOrPlantTypeEn: 'Vegetables & Spices (Ginger, Turmeric, Chillies, Tomatoes)',
    recommendedDosage: '8 - 12 ಚೀಲಗಳು ಪ್ರತಿ ಎಕರೆಗೆ',
    recommendedDosageEn: '8 - 12 Sacks per acre',
    applicationMethod: 'ಸಾಲುಗಳ ನಡುವೆ ಬೇರಿನ ವಲಯದಲ್ಲಿ ನೀಡುವುದು',
    applicationMethodEn: 'Band-apply along crop ridges and incorporate into soil',
    timing: 'ಭೂಮಿ ಸಿದ್ಧತೆ ಹಾಗೂ ಹೂವಾಡುವ ಹಂತದಲ್ಲಿ',
    timingEn: 'Soil bed preparation and early flowering',
    benefit: 'ಸೊರಗು ರೋಗ ಹಾಗೂ ನೆಮಟೋಡ್‌ಗಳ ವಿರುದ್ಧ ನೈಸರ್ಗಿಕ ರಕ್ಷಣೆ',
    benefitEn: 'Natural biological defense against bacterial wilt, fungal rot, and root-knot nematodes',
  },
  {
    cropOrPlantType: 'ಟೆರೇಸ್ ಮತ್ತು ಮನೆ ಕುಂಡಗಳ ಗಿಡಗಳು (ಹೂವು, ಅಲಂಕಾರಿಕ, ತರಕಾರಿ)',
    cropOrPlantTypeEn: 'Home Terrace & Potted Plants (Roses, Ornamental, Vegetables)',
    recommendedDosage: '2 - 3 ಚಮಚ (100 - 150 ಗ್ರಾಂ) ಪ್ರತಿ 12-ಇಂಚಿನ ಕುಂಡಕ್ಕೆ',
    recommendedDosageEn: '2 - 3 tablespoons (100 - 150g) per 12-inch pot',
    applicationMethod: 'ಕುಂಡದ ಮೇಲ್ಮಣ್ಣಿನಲ್ಲಿ ಹಗುರವಾಗಿ ಬೆರೆಸಿ, ನಂತರ ನೀರು ಹನಿಸುವುದು',
    applicationMethodEn: 'Loosen topsoil, mix evenly, and water lightly',
    timing: 'ಪ್ರತಿ 15 - 20 ದಿನಗಳಿಗೊಮ್ಮೆ ನಿಯಮಿತವಾಗಿ',
    timingEn: 'Regularly every 15 - 20 days',
    benefit: 'ದಟ್ಟ ಹಸಿರು ಎಲೆಗಳು, ಸಮೃದ್ಧ ಹೂವು, ಕಾಂಡದ ಬಲ ಹಾಗೂ ನಿರಂತರ ತಾಜಾತನ',
    benefitEn: 'Lush green foliage, vibrant blooms, strong stems, and long-lasting plant vitality',
  },
];

export const STORE_CONTACT = {
  brandName: 'ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)',
  brandSubtitle: '100% ನೈಸರ್ಗಿಕ ಸಾವಯವ ಗೊಬ್ಬರ',
  founder: 'ಗೌರಿಶಂಕರ ಕರೋಶಿ (Gourishankar Karoshi)',
  tagline: 'ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ • ರೈತನಿಂದ ರೈತನಿಗೆ',
  location: 'Dharwad, Karnataka, India (ಧಾರವಾಡ, ಕರ್ನಾಟಕ)',
  address: 'Gouri Gobbara Agro Natural Innovations, Dharwad, Karnataka - 580001',
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 97421 87421',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919742187421',
  email: 'contact@gourigobbara.com',
  operatingHours: 'Monday – Sunday: 8:00 AM to 8:00 PM (IST)',
  shippingNote: 'Direct farm dispatch across Karnataka & South India • Bulk transport for farms • Doorstep courier for garden bags',
  isWhatsAppConfigured: function (): boolean {
    const num = this.whatsappNumber;
    return Boolean(num && !num.includes('00000') && num.length >= 10);
  },
};

export function getLocalizedProduct(product: Product, lang: Language): Product {
  if (lang === 'en') {
    return {
      ...product,
      name: product.nameEn || product.name,
      subtitle: product.subtitleEn || product.subtitle,
      categoryName: product.categoryNameEn || product.categoryName,
      description: product.descriptionEn || product.description,
      usageInstructions: product.usageInstructionsEn || product.usageInstructions,
      artisanStory: product.artisanStoryEn || product.artisanStory,
      sizes: product.sizesEn && product.sizesEn.length > 0 ? product.sizesEn : product.sizes,
      specifications: {
        packaging: product.specifications.packagingEn || product.specifications.packaging,
        form: product.specifications.formEn || product.specifications.form,
        suitableCrops: product.specifications.suitableCropsEn || product.specifications.suitableCrops,
        applicationDosage: product.specifications.applicationDosageEn || product.specifications.applicationDosage,
        shelfLife: product.specifications.shelfLifeEn || product.specifications.shelfLife,
        origin: product.specifications.originEn || product.specifications.origin,
        composition: product.specifications.compositionEn || product.specifications.composition,
      },
    };
  }
  return product;
}

export function getLocalizedCategory(cat: CategoryInfo, lang: Language) {
  if (lang === 'en') {
    return {
      ...cat,
      name: cat.nameEn || cat.name,
      tagline: cat.taglineEn || cat.tagline,
      description: cat.descriptionEn || cat.description,
      badge: cat.badgeEn || cat.badge,
    };
  }
  return cat;
}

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

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function searchProducts(query: string, category?: string): Product[] {
  const q = query.toLowerCase().trim();
  return PRODUCTS.filter((p) => {
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.nameEn && p.nameEn.toLowerCase().includes(q)) ||
      p.code.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.descriptionEn && p.descriptionEn.toLowerCase().includes(q)) ||
      p.categoryName.toLowerCase().includes(q);
    const matchesCategory = !category || category === 'all' || p.category === category;
    return matchesQuery && matchesCategory;
  });
}
