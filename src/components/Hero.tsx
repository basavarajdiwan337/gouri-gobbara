'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useOrder } from '@/context/OrderContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  SparklesIcon,
  AwardIcon,
  TruckIcon,
  BagIcon,
  ShieldCheckIcon,
} from '@/components/icons';
import { PRODUCTS, getLocalizedProduct } from '@/data/products';
import { Product } from '@/types';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { ProductImage } from '@/components/ProductImage';

export function Hero() {
  const { addToOrder } = useOrder();
  const { language, t } = useLanguage();
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [rawShowcaseProduct, setRawShowcaseProduct] = useState<Product>(PRODUCTS[0]);

  const loadShowcaseProduct = useCallback(() => {
    fetch(`/api/products?t=${Date.now()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products) && data.products.length > 0) {
          const featured = data.products.find((p: Product) => p.isFeatured) || data.products[0];
          setRawShowcaseProduct(featured);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadShowcaseProduct();

    const handleFocus = () => loadShowcaseProduct();
    const handleUpdate = () => loadShowcaseProduct();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'gouri_products_updated') {
        loadShowcaseProduct();
      }
    };

    window.addEventListener('focus', handleFocus);
    window.addEventListener('gouri-products-updated', handleUpdate);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('gouri-products-updated', handleUpdate);
      window.removeEventListener('storage', handleStorage);
    };
  }, [loadShowcaseProduct]);

  const showcaseProduct = getLocalizedProduct(rawShowcaseProduct, language);

  return (
    <>
      <section className="relative overflow-hidden bg-forest-950 text-white border-b border-forest-800">
        {/* Decorative Nature & Soil Texture Background */}
        <div className="absolute inset-0 bg-mandala-dark opacity-25 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-forest-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-earth-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Agricultural Copy & Direct CTAs */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5 text-center lg:text-left">
              {/* Top Tagline Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/90 border border-forest-600/50 text-forest-200 text-xs font-semibold backdrop-blur-xs shadow-xs">
                <SparklesIcon className="w-3.5 h-3.5 text-forest-300" />
                <span>{t('hero_badge')}</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                {t('hero_title_prefix')}{' '}
                <span className="text-gold-gradient block sm:inline">{t('hero_title_highlight')}</span>{' '}
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-bold text-forest-100 mt-1">
                  {t('hero_title_suffix')}
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-sm sm:text-base lg:text-lg text-forest-100/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {t('hero_desc')}
              </p>

              {/* Trust Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-xs text-forest-200">
                <div className="p-2.5 rounded-xl bg-forest-900/80 border border-forest-700/50 flex flex-col justify-center items-center sm:items-start gap-1">
                  <div className="flex items-center gap-1.5">
                    <AwardIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span className="font-bold text-white">{t('hero_badge_water')}</span>
                  </div>
                  <span className="text-[11px] text-forest-300">{t('hero_badge_water_sub')}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-forest-900/80 border border-forest-700/50 flex flex-col justify-center items-center sm:items-start gap-1">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheckIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span className="font-bold text-white">{t('hero_badge_microbe')}</span>
                  </div>
                  <span className="text-[11px] text-forest-300">{t('hero_badge_microbe_sub')}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-forest-900/80 border border-forest-700/50 flex flex-col justify-center items-center sm:items-start gap-1">
                  <div className="flex items-center gap-1.5">
                    <SparklesIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span className="font-bold text-white">{t('hero_badge_weed')}</span>
                  </div>
                  <span className="text-[11px] text-forest-300">{t('hero_badge_weed_sub')}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-forest-900/80 border border-forest-700/50 flex flex-col justify-center items-center sm:items-start gap-1">
                  <div className="flex items-center gap-1.5">
                    <TruckIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span className="font-bold text-white">{t('hero_badge_dharwad')}</span>
                  </div>
                  <span className="text-[11px] text-forest-300">{t('hero_badge_dharwad_sub')}</span>
                </div>
              </div>

              {/* Primary Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  href="/#catalog"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-forest-600 hover:bg-forest-500 text-white font-bold text-sm shadow-md transition-all duration-200"
                >
                  <BagIcon className="w-4 h-4" />
                  <span>{t('hero_btn_explore')}</span>
                </Link>

                <button
                  onClick={() => setIsGuideOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-forest-900/90 hover:bg-forest-800 text-forest-200 border border-forest-700 text-sm font-semibold transition-all"
                >
                  <SparklesIcon className="w-4 h-4 text-forest-400" />
                  <span>{t('hero_btn_guide')}</span>
                </button>
              </div>

              {/* Secondary Farmer Info Snippet */}
              <div className="pt-2 text-xs text-forest-300/90 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2 sm:gap-4">
                <span>📍 {language === 'en' ? 'Dispatched from Dharwad Hub' : 'ಧಾರವಾಡ ಕೇಂದ್ರದಿಂದ ವಿತರಣೆ (Hubli-Dharwad)'}</span>
                <span className="hidden sm:inline">•</span>
                <span>🚜 {language === 'en' ? 'For Farm Fields & Terrace Gardens' : 'ವಾಣಿಜ್ಯ ಕೃಷಿ & ನಗರ ತೋಟಗಾರಿಕೆ'}</span>
              </div>
            </div>

            {/* Right Column: Featured Product Card / Brand Emblem Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-white rounded-2xl border border-forest-600/30 shadow-2xl p-5 text-soil-900 overflow-hidden relative group">
                {/* Visual Media with Bag Mockup */}
                <div className="relative aspect-[4/3] w-full rounded-xl bg-soil-100 overflow-hidden border border-soil-200 flex items-center justify-center">
                  <ProductImage
                    src={showcaseProduct.image}
                    alt={showcaseProduct.name}
                    productName={showcaseProduct.name}
                    subtitle={showcaseProduct.subtitle}
                    categoryName={showcaseProduct.categoryName}
                    packSize={showcaseProduct.sizes[0]}
                    code={showcaseProduct.code}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 400px"
                  />
                  {showcaseProduct.discountPercent > 0 && (
                    <div className="absolute top-3 left-3 bg-forest-700 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-xs z-20">
                      {showcaseProduct.discountPercent}% {language === 'en' ? 'OFF' : 'ರಿಯಾಯಿತಿ'}
                    </div>
                  )}
                </div>

                {/* Product Summary */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs text-forest-700 font-semibold">
                    <span>{showcaseProduct.categoryName}</span>
                    <span>{language === 'en' ? 'Code:' : 'ಕೋಡ್:'} {showcaseProduct.code}</span>
                  </div>

                  <h3 className="text-lg font-bold text-soil-900 leading-snug line-clamp-1">
                    {showcaseProduct.name}
                  </h3>

                  <p className="text-xs text-soil-600 line-clamp-2">
                    {showcaseProduct.description}
                  </p>

                  <div className="flex items-baseline gap-2 pt-1">
                    <span className="text-xl font-extrabold text-forest-800">
                      ₹{showcaseProduct.discountedPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-soil-400 line-through">
                      ₹{showcaseProduct.originalPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-forest-700 font-bold ml-auto">
                      {language === 'en' ? 'Save' : 'ಉಳಿತಾಯ'}: ₹{(showcaseProduct.originalPrice - showcaseProduct.discountedPrice).toLocaleString('en-IN')}
                    </span>
                  </div>

                  {/* Add to Order Quick Action */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => addToOrder(rawShowcaseProduct, showcaseProduct.sizes[0], 1)}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-semibold text-xs shadow-xs transition-colors"
                    >
                      <BagIcon className="w-3.5 h-3.5" />
                      <span>{t('hero_btn_add')}</span>
                    </button>
                    <Link
                      href={`/products/${showcaseProduct.id}`}
                      className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-soil-100 hover:bg-soil-200 text-soil-800 font-semibold text-xs transition-colors"
                    >
                      <span>{t('product_view_details')}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guide Modal */}
      <SizeGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </>
  );
}
