'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useOrder } from '@/context/OrderContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedProduct } from '@/data/products';
import {
  BagIcon,
  WhatsAppIcon,
  StarIcon,
  ShieldCheckIcon,
  SparklesIcon,
  PlusIcon,
  MinusIcon,
  ArrowLeftIcon,
  CheckIcon,
} from '@/components/icons';
import { ProductCard } from '@/components/ProductCard';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { ProductImage } from '@/components/ProductImage';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({ product: rawProduct, relatedProducts }: ProductDetailClientProps) {
  const { addToOrder, generateSingleProductWhatsAppUrl, isWhatsAppConfigured } = useOrder();
  const { language, t } = useLanguage();
  const product = getLocalizedProduct(rawProduct, language);

  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard Pack');
  const [quantity, setQuantity] = useState<number>(1);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'specifications' | 'usage' | 'research'>('specifications');
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToOrder = () => {
    addToOrder(rawProduct, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const handleDirectWhatsApp = () => {
    if (!isWhatsAppConfigured) {
      alert(
        language === 'en'
          ? 'Gouri Gobbara WhatsApp ordering is being set up. Please contact our phone number directly.'
          : 'ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) WhatsApp ordering is being set up. Please contact our phone number directly.'
      );
      return;
    }
    const url = generateSingleProductWhatsAppUrl(rawProduct, selectedSize, quantity, language);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const allImages = Array.from(new Set([product.image, ...(product.galleryImages || [])]));

  return (
    <>
      <div className="bg-soil-50 text-soil-900 min-h-screen py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-soil-500">
            <Link href="/" className="hover:text-forest-800 transition-colors flex items-center gap-1">
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>{t('nav_home')}</span>
            </Link>
            <span>/</span>
            <Link href="/#catalog" className="hover:text-forest-800 transition-colors">
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="text-soil-800 font-semibold truncate max-w-xs">{product.name}</span>
          </nav>

          {/* Main Product Showcase Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white rounded-3xl border border-soil-200 p-6 sm:p-8 lg:p-10 shadow-sm">
            {/* Left Column: Image Gallery */}
            <div className="lg:col-span-6 space-y-4">
              {/* Primary Showcase Image */}
              <div className="relative aspect-[4/3] w-full rounded-2xl bg-soil-100 border border-soil-200 overflow-hidden flex items-center justify-center shadow-inner">
                <ProductImage
                  src={selectedImage}
                  alt={product.name}
                  productName={product.name}
                  subtitle={product.subtitle}
                  categoryName={product.categoryName}
                  packSize={selectedSize}
                  code={product.code}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {product.discountPercent > 0 && (
                  <div className="absolute top-4 left-4 bg-forest-800 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs z-20">
                    {product.discountPercent}% {language === 'en' ? 'OFF' : 'ರಿಯಾಯಿತಿ'}
                  </div>
                )}
              </div>

              {/* Thumbnail Selector */}
              {allImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-20 h-16 rounded-xl bg-soil-100 border-2 overflow-hidden shrink-0 transition-all flex items-center justify-center ${
                        selectedImage === img
                          ? 'border-forest-700 ring-2 ring-forest-500/20 shadow-xs'
                          : 'border-soil-200 hover:border-soil-400 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <ProductImage
                        src={img}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        productName={product.name}
                        code={product.code}
                        isThumbnail={true}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Product Details & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Category & Code Pill */}
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-forest-700 bg-forest-50 px-3 py-1 rounded-full border border-forest-200">
                    {product.categoryName}
                  </span>
                  <span className="text-soil-500 font-mono">
                    {language === 'en' ? 'Code:' : 'ಕೋಡ್:'} {product.code}
                  </span>
                </div>

                {/* Product Name */}
                <h1 className="text-2xl sm:text-3xl font-extrabold text-soil-950 leading-tight">
                  {product.name}
                </h1>

                {/* Subtitle */}
                <p className="text-sm text-soil-600 leading-relaxed font-normal">
                  {product.subtitle}
                </p>

                {/* Rating & Origin */}
                <div className="flex items-center gap-3 text-xs text-soil-600 pt-1">
                  <div className="flex items-center gap-1 text-earth-500">
                    <StarIcon className="w-4 h-4 fill-earth-500 text-earth-500" />
                    <span className="font-bold text-soil-900">{product.rating}</span>
                    <span className="text-soil-400">
                      ({product.reviewCount} {language === 'en' ? 'grower reviews' : 'ರೈತರ ಅನುಭವ'})
                    </span>
                  </div>
                  <span>•</span>
                  <span>{language === 'en' ? 'Origin: Dharwad, Karnataka' : 'ಮೂಲ: ಧಾರವಾಡ, ಕರ್ನಾಟಕ'}</span>
                </div>

                {/* Pricing Box */}
                <div className="p-4 rounded-2xl bg-forest-50/70 border border-forest-200/80 flex items-baseline justify-between">
                  <div>
                    <span className="text-xs text-soil-500 block">
                      {t('product_estimated_price')}:
                    </span>
                    <div className="flex items-baseline gap-2.5 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-black text-forest-900">
                        ₹{product.discountedPrice.toLocaleString('en-IN')}
                      </span>
                      {product.originalPrice > product.discountedPrice && (
                        <span className="text-sm text-soil-400 line-through">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  {product.discountPercent > 0 && (
                    <span className="text-xs font-bold text-forest-800 bg-white px-3 py-1 rounded-full border border-forest-300 shadow-2xs">
                      {language === 'en' ? 'Save' : 'ಉಳಿತಾಯ'} ₹{(product.originalPrice - product.discountedPrice).toLocaleString('en-IN')}
                    </span>
                  )}
                </div>

                {/* Packaging Size / Variant Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-soil-900">
                        {language === 'en' ? 'Packaging Size:' : 'ಪ್ಯಾಕಿಂಗ್ ಗಾತ್ರ:'}
                      </span>
                      <button
                        onClick={() => setIsGuideOpen(true)}
                        className="text-forest-700 hover:text-forest-900 underline font-semibold flex items-center gap-1"
                      >
                        <SparklesIcon className="w-3.5 h-3.5" />
                        <span>{t('nav_dosage_guide')}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((sz) => {
                        const isSelected = selectedSize === sz;
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setSelectedSize(sz)}
                            className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                              isSelected
                                ? 'bg-forest-800 text-white border-forest-800 shadow-xs'
                                : 'bg-soil-50 text-soil-800 border-soil-300 hover:border-forest-500'
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Quantity Selector */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-bold text-soil-900">
                    {t('product_quantity')}:
                  </label>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-soil-300 rounded-xl bg-white overflow-hidden shadow-2xs">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-3 py-2 text-soil-600 hover:bg-soil-100 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <MinusIcon className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-sm font-bold text-soil-900 min-w-8 text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-3 py-2 text-soil-600 hover:bg-soil-100 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <PlusIcon className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-xs text-soil-500">
                      ({language === 'en' ? 'Estimated Total:' : 'ಒಟ್ಟು ಅಂದಾಜು:'} ₹{(product.discountedPrice * quantity).toLocaleString('en-IN')})
                    </span>
                  </div>
                </div>
              </div>

              {/* Order Actions */}
              <div className="pt-4 border-t border-soil-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleAddToOrder}
                    className={`py-3 px-5 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 ${
                      isAdded
                        ? 'bg-forest-600 text-white'
                        : 'bg-forest-700 hover:bg-forest-800 text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <CheckIcon className="w-4 h-4" />
                        <span>{t('product_added')}</span>
                      </>
                    ) : (
                      <>
                        <BagIcon className="w-4 h-4" />
                        <span>{t('product_add_to_order')}</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleDirectWhatsApp}
                    className="py-3 px-5 rounded-xl bg-forest-50 hover:bg-forest-100 border border-forest-300 text-forest-900 font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-2xs"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-forest-700" />
                    <span>{t('product_enquire_whatsapp')}</span>
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-soil-100 text-soil-600 text-[11px] leading-relaxed flex items-center gap-2">
                  <ShieldCheckIcon className="w-4 h-4 text-forest-700 shrink-0" />
                  <span>
                    {language === 'en'
                      ? 'No online payments on website. Availability, truck load rates, and delivery are arranged directly via WhatsApp.'
                      : 'ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಪಾವತಿ ಸ್ವೀಕರಿಸುವುದಿಲ್ಲ. ಆರ್ಡರ್, ಸಾಗಾಣಿಕೆ ಮತ್ತು ಲಭ್ಯತೆಯನ್ನು WhatsApp ಮೂಲಕ ನೇರವಾಗಿ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ.'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Product Specifications and Research Tabs */}
          <div className="bg-white rounded-3xl border border-soil-200 p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
            {/* Tab Navigation */}
            <div className="flex border-b border-soil-200 gap-4 sm:gap-8 overflow-x-auto">
              <button
                onClick={() => setActiveTab('specifications')}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'specifications'
                    ? 'border-forest-700 text-forest-900'
                    : 'border-transparent text-soil-500 hover:text-soil-800'
                }`}
              >
                {t('product_tab_specs')}
              </button>
              <button
                onClick={() => setActiveTab('usage')}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'usage'
                    ? 'border-forest-700 text-forest-900'
                    : 'border-transparent text-soil-500 hover:text-soil-800'
                }`}
              >
                {t('product_tab_dosage')}
              </button>
              <button
                onClick={() => setActiveTab('research')}
                className={`pb-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === 'research'
                    ? 'border-forest-700 text-forest-900'
                    : 'border-transparent text-soil-500 hover:text-soil-800'
                }`}
              >
                {t('product_tab_research')}
              </button>
            </div>

            {/* Tab Contents */}
            {activeTab === 'specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_packaging')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.packaging}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_form')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.form}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_crops')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.suitableCrops}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_dosage')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.applicationDosage}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_shelf_life')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.shelfLife}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_origin')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.origin}</span>
                </div>
                <div className="md:col-span-2 p-3.5 rounded-xl bg-soil-50 border border-soil-200">
                  <span className="text-soil-500 text-xs block">{t('product_composition')}</span>
                  <span className="font-bold text-soil-900 mt-0.5 block">{product.specifications.composition}</span>
                </div>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-4 text-sm leading-relaxed text-soil-700">
                <div className="p-4 rounded-2xl bg-forest-50 border border-forest-200">
                  <h4 className="font-bold text-forest-900 text-sm mb-1">
                    {language === 'en' ? 'Recommended Application Instructions:' : 'ಶಿಫಾರಸು ಮಾಡಿದ ಬಳಕೆ ವಿಧಾನ:'}
                  </h4>
                  <p className="text-xs sm:text-sm text-soil-700 leading-relaxed">
                    {product.usageInstructions ||
                      (language === 'en'
                        ? 'Broadcast evenly across topsoil during field preparation or ring-apply around orchard tree drip lines before light watering.'
                        : 'ಬಿತ್ತನೆ ಅಥವಾ ನಾಟಿ ಪೂರ್ವದಲ್ಲಿ ಭೂಮಿ ಹಸನ ಮಾಡುವಾಗ ಮಣ್ಣಿನಲ್ಲಿ ಸಮನಾಗಿ ಬೆರೆಸಿ. ಹಣ್ಣಿನ ಮರಗಳು ಅಥವಾ ತೋಟಗಾರಿಕಾ ಬೆಳೆಗಳಿಗೆ ಬುಡದ ಸುತ್ತಲೂ ಉಂಗುರಾಕಾರದಲ್ಲಿ ನೀಡಿ ಮಣ್ಣು ಮುಚ್ಚುವುದು.')}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-soil-50 border border-soil-200">
                  <h4 className="font-bold text-soil-900 text-sm mb-1">
                    {language === 'en' ? 'Moisture Management & Water Savings:' : 'ನೀರಿನ ನಿರ್ವಹಣೆ & ಸಂರಕ್ಷಣೆ:'}
                  </h4>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {language === 'en'
                      ? 'Gouri Gobbara significantly enhances the organic sponge structure of soil. Water gently after application. Plants stay vibrant even under reduced irrigation schedules.'
                      : 'ಗೌರಿ ಗೊಬ್ಬರವು ಮಣ್ಣಿನ ಜಲಧಾರಣಾ ಶಕ್ತಿಯನ್ನು ವೃದ್ಧಿಸುತ್ತದೆ. ಗೊಬ್ಬರ ನೀಡಿದ ನಂತರ ಹಗುರವಾಗಿ ನೀರು ಹಾಯಿಸಿ ತೇವಾಂಶ ಉಳಿಸಿಕೊಳ್ಳಿ. ಸಾಂಪ್ರದಾಯಿಕ ಪದ್ಧತಿಗಿಂತ ಕಡಿಮೆ ನೀರಿನಲ್ಲೂ ಬೆಳೆ ಸಮೃದ್ಧವಾಗಿ ಬೆಳೆಯುತ್ತದೆ.'}
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'research' && (
              <div className="space-y-4 text-sm leading-relaxed text-soil-700">
                <p className="text-xs sm:text-sm leading-relaxed">
                  {product.artisanStory}
                </p>
                <div className="p-4 rounded-xl bg-soil-50 border border-soil-200 text-xs text-soil-600">
                  <strong className="block text-soil-900 font-bold mb-1">
                    {language === 'en' ? 'From Farmer to Farmer Philosophy:' : 'ರೈತನಿಂದ ರೈತನಿಗೆ ತತ್ವ:'}
                  </strong>
                  {language === 'en'
                    ? 'Born out of extensive field observations in Dharwad, Karnataka by researcher Gourishankar Karoshi to create sustainable, low-input high-yield organic manure for farmers.'
                    : 'ರೈತರ ನೈಜ ಕಷ್ಟಗಳು ಮತ್ತು ಹವಾಮಾನ ವೈಪರೀತ್ಯಗಳನ್ನು ಅಧ್ಯಯನ ಮಾಡಿ, ಕಡಿಮೆ ಖರ್ಚಿನಲ್ಲಿ ಗರಿಷ್ಠ ಇಳುವರಿ ಪಡೆಯಲು ಗೌರಿಶಂಕರ ಕರೋಶಿ ಅವರು ಧಾರವಾಡದಲ್ಲಿ ರೂಪಿಸಿದ ನೈಸರ್ಗಿಕ ಕೃಷಿ ಮಾದರಿ.'}
                </div>
              </div>
            )}
          </div>

          {/* Related Products Grid */}
          {relatedProducts.length > 0 && (
            <div className="space-y-6 pt-4">
              <h2 className="text-2xl font-bold text-soil-950">
                {language === 'en' ? 'Related Organic Manure Products' : 'ಇತರ ಸಂಬಂಧಿತ ಗೊಬ್ಬರಗಳು'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Guide Modal */}
      <SizeGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </>
  );
}
