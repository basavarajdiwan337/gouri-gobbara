'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useOrder } from '@/context/OrderContext';
import {
  BagIcon,
  WhatsAppIcon,
  StarIcon,
  SparklesIcon,
  EyeIcon,
} from '@/components/icons';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToOrder, generateSingleProductWhatsAppUrl } = useOrder();
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '2.4');
  const [isAddedRecently, setIsAddedRecently] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToOrder(product, selectedSize, 1);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 2000);
  };

  const handleDirectWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = generateSingleProductWhatsAppUrl(product, selectedSize, 1);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="jewelry-card bg-white rounded-2xl border border-gold-200/90 shadow-sm overflow-hidden flex flex-col group relative">
      {/* Top Media Showcase Container */}
      <div className="relative aspect-square w-full bg-ivory-100 overflow-hidden border-b border-gold-100">
        <Link href={`/products/${product.id}`} className="block w-full h-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.discountPercent > 0 && (
            <span className="inline-block px-2.5 py-1 rounded-full bg-maroon-800 text-gold-300 font-bold text-[11px] shadow-sm tracking-wide border border-gold-400/40">
              {product.discountPercent}% OFF
            </span>
          )}

          {product.isBestSeller && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-800 text-emerald-100 font-semibold text-[10px] shadow-sm border border-emerald-600/40">
              <SparklesIcon className="w-3 h-3 text-emerald-300" />
              Best Seller
            </span>
          )}

          {product.isNewArrival && (
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-gold-500 text-maroon-950 font-bold text-[10px] shadow-sm">
              New Design
            </span>
          )}
        </div>

        {/* Product Code Badge (Top Right) */}
        <div className="absolute top-3 right-3 z-10">
          <span className="font-mono text-[11px] font-bold px-2 py-1 rounded-md bg-white/90 backdrop-blur-sm text-maroon-950 border border-gold-300 shadow-sm">
            {product.code}
          </span>
        </div>

        {/* Quick View Hover Link */}
        <Link
          href={`/products/${product.id}`}
          className="absolute inset-x-4 bottom-3 py-2 rounded-xl bg-maroon-950/85 hover:bg-maroon-900 text-gold-300 text-xs font-semibold backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-1.5 shadow-md"
        >
          <EyeIcon className="w-4 h-4" />
          <span>View Bangle Details</span>
        </Link>
      </div>

      {/* Product Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-ivory-800 mb-1">
            <span className="font-medium text-emerald-800 uppercase tracking-wider text-[11px]">
              {product.categoryName}
            </span>

            <div className="flex items-center gap-1 text-gold-600 font-semibold">
              <StarIcon className="w-3.5 h-3.5 text-gold-500" />
              <span>{product.rating}</span>
              <span className="text-ivory-700 text-[10px]">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <Link
            href={`/products/${product.id}`}
            className="font-serif font-bold text-base sm:text-lg text-maroon-950 hover:text-maroon-700 transition-colors line-clamp-2 leading-snug"
          >
            {product.name}
          </Link>

          <p className="text-xs text-ivory-800 line-clamp-1 mt-1">
            {product.subtitle}
          </p>
        </div>

        {/* Pricing Section */}
        <div className="pt-2 border-t border-ivory-100">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xl sm:text-2xl font-extrabold text-maroon-900">
              ₹{product.discountedPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-xs sm:text-sm text-ivory-700 line-through">
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              Save ₹{(product.originalPrice - product.discountedPrice).toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Size Selection Pill Buttons */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-medium text-ivory-800 mb-1.5">
            <span>Select Wrist Size:</span>
            <span className="font-semibold text-maroon-900">{selectedSize}</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold font-mono transition-all ${
                  selectedSize === size
                    ? 'bg-maroon-900 text-gold-300 border border-gold-400 shadow-sm scale-105'
                    : 'bg-ivory-100 text-ivory-900 border border-ivory-200 hover:border-gold-300 hover:bg-gold-50/50'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          {/* Add to Order Button */}
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm ${
              isAddedRecently
                ? 'bg-emerald-700 text-white'
                : 'bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950'
            }`}
          >
            <BagIcon className="w-3.5 h-3.5" />
            <span>{isAddedRecently ? 'Added! ✓' : 'Add to Order'}</span>
          </button>

          {/* Quick WhatsApp Button */}
          <button
            type="button"
            onClick={handleDirectWhatsApp}
            title="Inquire directly on WhatsApp"
            className="w-full py-2.5 px-3 rounded-xl bg-emerald-800/90 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm border border-emerald-600/40"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-300" />
            <span>WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
