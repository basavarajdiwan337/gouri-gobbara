'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { useOrder } from '@/context/OrderContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedProduct } from '@/data/products';
import { ProductImage } from '@/components/ProductImage';
import {
  BagIcon,
  WhatsAppIcon,
  StarIcon,
  EyeIcon,
  CheckIcon,
} from '@/components/icons';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product: rawProduct }: ProductCardProps) {
  const { addToOrder, generateSingleProductWhatsAppUrl, isWhatsAppConfigured } = useOrder();
  const { language, t } = useLanguage();
  const product = getLocalizedProduct(rawProduct, language);

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard Pack');
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToOrder(rawProduct, selectedSize, 1);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  const handleDirectWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isWhatsAppConfigured) {
      alert(
        language === 'en'
          ? 'Gouri Gobbara WhatsApp ordering is being set up. Please call our phone number directly.'
          : 'ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) WhatsApp ordering is being set up. Please contact our phone number directly.'
      );
      return;
    }
    const url = generateSingleProductWhatsAppUrl(rawProduct, selectedSize, 1, language);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="agricultural-card bg-white rounded-2xl border border-soil-200 shadow-xs overflow-hidden flex flex-col justify-between group relative hover:border-forest-600/40">
      {/* Top Media Showcase Container */}
      <div>
        <div className="relative aspect-[4/3] w-full bg-soil-100 overflow-hidden border-b border-soil-100 flex items-center justify-center">
          <Link href={`/products/${product.id}`} className="relative block w-full h-full">
            <ProductImage
              src={product.image}
              alt={product.name}
              productName={product.name}
              subtitle={product.subtitle}
              categoryName={product.categoryName}
              packSize={selectedSize}
              code={product.code}
              fill
              className="group-hover:scale-105 transition-transform duration-500 ease-out"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </Link>

          {/* Badges Overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20 pointer-events-none">
            {product.discountPercent > 0 && (
              <span className="inline-block px-2.5 py-1 rounded-full bg-forest-800 text-white font-bold text-[11px] shadow-xs tracking-wide">
                {product.discountPercent}% {language === 'en' ? 'OFF' : 'ರಿಯಾಯಿತಿ'}
              </span>
            )}
            {product.isBestSeller && (
              <span className="inline-block px-2 py-0.5 rounded-full bg-earth-500 text-white font-bold text-[10px] shadow-xs">
                {language === 'en' ? 'Best Seller' : 'ಹೆಚ್ಚು ಮಾರಾಟವಾದದ್ದು'}
              </span>
            )}
          </div>

          {/* Quick View Link Icon */}
          <Link
            href={`/products/${product.id}`}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs text-soil-700 hover:text-forest-800 flex items-center justify-center shadow-xs opacity-0 group-hover:opacity-100 transition-opacity z-20"
            title={t('product_view_details')}
          >
            <EyeIcon className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Content Details */}
        <div className="p-4 sm:p-5 space-y-3">
          <div className="space-y-1.5">
            {/* Category & Code Subtitle */}
            <div className="flex items-center justify-between text-[11px] font-semibold text-forest-700">
              <span className="truncate">{product.categoryName}</span>
              <span className="text-soil-400 font-mono text-[10px]">{product.code}</span>
            </div>

            {/* Product Title */}
            <Link href={`/products/${product.id}`} className="block group-hover:text-forest-800 transition-colors">
              <h3 className="font-bold text-soil-950 text-base leading-snug line-clamp-1">
                {product.name}
              </h3>
            </Link>

            {/* Subtitle / Key Benefit */}
            <p className="text-xs text-soil-600 line-clamp-2 leading-relaxed">
              {product.subtitle}
            </p>
          </div>

          {/* Packaging Size / Variant Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="pt-1">
              <div className="flex items-center justify-between mb-1.5 text-[11px] text-soil-600 font-medium">
                <span>{t('product_pack_size')}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setSelectedSize(sz);
                      }}
                      className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-all ${
                        isSelected
                          ? 'bg-forest-800 text-white border-forest-800 shadow-xs'
                          : 'bg-soil-50 text-soil-700 border-soil-200 hover:border-forest-400'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pricing and Action Buttons */}
      <div className="p-4 sm:p-5 pt-0 space-y-3 border-t border-soil-100">
        <div className="flex items-baseline justify-between pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-forest-800">
              ₹{product.discountedPrice.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.discountedPrice && (
              <span className="text-xs text-soil-400 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <span className="text-[11px] text-forest-600 font-medium flex items-center gap-1">
            <StarIcon className="w-3 h-3 text-earth-500 fill-earth-500" />
            <span>{product.rating}</span>
          </span>
        </div>

        {/* Action Button Row */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleAdd}
            className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl font-bold text-xs shadow-xs transition-all ${
              isAddedRecently
                ? 'bg-forest-600 text-white'
                : 'bg-forest-700 hover:bg-forest-800 text-white'
            }`}
          >
            {isAddedRecently ? (
              <>
                <CheckIcon className="w-3.5 h-3.5" />
                <span>{t('product_added')}</span>
              </>
            ) : (
              <>
                <BagIcon className="w-3.5 h-3.5" />
                <span>{t('product_add_to_order')}</span>
              </>
            )}
          </button>

          <button
            onClick={handleDirectWhatsApp}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-forest-50 hover:bg-forest-100 border border-forest-300 text-forest-900 font-bold text-xs transition-all"
            title={t('product_enquire_whatsapp')}
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-forest-700" />
            <span>{language === 'en' ? 'Enquire' : 'ವಿಚಾರಿಸಿ'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
