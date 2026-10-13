'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useOrder } from '@/context/OrderContext';
import {
  BagIcon,
  WhatsAppIcon,
  InstagramIcon,
  StarIcon,
  RulerIcon,
  ShieldCheckIcon,
  TruckIcon,
  SparklesIcon,
  PlusIcon,
  MinusIcon,
  ArrowLeftIcon,
  AwardIcon,
} from '@/components/icons';
import { STORE_CONTACT } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { SizeGuideModal } from '@/components/SizeGuideModal';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addToOrder, generateSingleProductWhatsAppUrl } = useOrder();
  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || '2.4');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'specifications' | 'artisan' | 'care'>('specifications');
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToOrder = () => {
    addToOrder(product, selectedSize, quantity);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2500);
  };

  const handleDirectWhatsApp = () => {
    const url = generateSingleProductWhatsAppUrl(product, selectedSize, quantity);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const allImages = Array.from(new Set([product.image, ...product.galleryImages]));

  return (
    <>
      <div className="bg-ivory-50 text-ivory-900 min-h-screen py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-ivory-800">
            <Link href="/" className="hover:text-maroon-800 transition-colors flex items-center gap-1">
              <ArrowLeftIcon className="w-3.5 h-3.5" />
              <span>Catalog Home</span>
            </Link>
            <span>/</span>
            <Link href="/#catalog" className="hover:text-maroon-800 transition-colors">
              {product.categoryName}
            </Link>
            <span>/</span>
            <span className="font-semibold text-maroon-900 truncate max-w-xs">{product.name}</span>
          </nav>

          {/* Main Product Showcase Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Image Gallery (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Main Showcase Image Container */}
              <div className="relative aspect-square w-full rounded-3xl bg-white border-2 border-gold-300 shadow-lg overflow-hidden group">
                <Image
                  src={selectedImage}
                  alt={product.name}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />

                {/* Badges Overlay */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="px-3 py-1 rounded-full bg-maroon-800 text-gold-300 font-bold text-xs tracking-wide shadow-md border border-gold-400/40">
                    {product.discountPercent}% OFF
                  </span>
                  {product.isBestSeller && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-800 text-emerald-100 font-semibold text-xs shadow-md">
                      Best Seller
                    </span>
                  )}
                </div>

                <div className="absolute top-4 right-4 font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-white text-maroon-950 border border-gold-300 shadow-sm">
                  {product.code}
                </div>
              </div>

              {/* Thumbnail Selector */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-20 h-20 rounded-xl bg-white p-1 border-2 overflow-hidden transition-all shrink-0 ${
                        selectedImage === img
                          ? 'border-maroon-800 shadow-md scale-105'
                          : 'border-gold-200 hover:border-gold-400 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} view ${idx + 1}`}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Authenticity Guarantee Callout */}
              <div className="p-4 rounded-2xl bg-white border border-gold-200 shadow-sm space-y-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-800 font-bold">
                  <ShieldCheckIcon className="w-4 h-4 text-emerald-700" />
                  <span>Jai Bhavani Handmade Promise</span>
                </div>
                <p className="text-ivory-800 leading-relaxed">
                  Individually designed and handmade by Shruti. Gentle on the skin and crafted with premium silk threads, kundan stones, and mirrors.
                </p>
              </div>
            </div>

            {/* Right Column: Pricing, Sizing, Ordering Actions (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category & Ratings */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    {product.categoryName}
                  </span>
                  <div className="flex items-center gap-1.5 text-gold-600 text-xs font-bold bg-gold-50 px-2.5 py-1 rounded-full border border-gold-200">
                    <StarIcon className="w-4 h-4 text-gold-500 fill-current" />
                    <span>{product.rating}</span>
                    <span className="text-ivory-700">({product.reviewCount} Reviews)</span>
                  </div>
                </div>

                <h1 className="font-serif text-2xl sm:text-4xl font-bold text-maroon-950 leading-tight">
                  {product.name}
                </h1>
                <p className="text-sm sm:text-base text-ivory-800 leading-relaxed">
                  {product.subtitle}
                </p>
              </div>

              {/* Price Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-gold-300 shadow-sm space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-maroon-900">
                    ₹{product.discountedPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="text-base sm:text-lg text-ivory-700 line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs">
                    Save ₹{(product.originalPrice - product.discountedPrice).toLocaleString('en-IN')} ({product.discountPercent}% OFF)
                  </span>
                </div>
                <p className="text-xs text-ivory-700">
                  Price inclusive of all taxes. Insured Pan-India express delivery included for festive orders.
                </p>
              </div>

              {/* Size Selector with Guide Button */}
              <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-white border border-gold-200/90 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-maroon-950 block">
                      Select Bangle Wrist Size:
                    </label>
                    <span className="text-xs text-ivory-800">
                      Chosen: <strong className="text-maroon-900">{selectedSize} (Standard Indian)</strong>
                    </span>
                  </div>

                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="text-xs font-semibold text-maroon-800 hover:text-maroon-950 underline underline-offset-2 flex items-center gap-1 transition-colors"
                  >
                    <RulerIcon className="w-3.5 h-3.5 text-gold-600" />
                    <span>View Size Chart</span>
                  </button>
                </div>

                {/* Size Radio Pills */}
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold font-mono transition-all text-center flex flex-col items-center justify-center border ${
                        selectedSize === size
                          ? 'bg-maroon-900 text-gold-300 border-gold-400 shadow-md scale-102 ring-2 ring-gold-400/40'
                          : 'bg-ivory-100 text-ivory-900 border-ivory-200 hover:border-gold-400 hover:bg-gold-50/50'
                      }`}
                    >
                      <span>{size}</span>
                      <span className="text-[10px] font-normal opacity-80 mt-0.5">Indian</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold uppercase tracking-wider text-ivory-900">
                  Quantity:
                </span>
                <div className="flex items-center border border-gold-300 rounded-xl bg-white overflow-hidden shadow-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="p-2.5 hover:bg-gold-100 text-maroon-900 transition-colors"
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-sm font-bold text-maroon-950 font-mono">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="p-2.5 hover:bg-gold-100 text-maroon-900 transition-colors"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-xs text-ivory-700">
                  Total: <strong className="text-maroon-950">₹{(product.discountedPrice * quantity).toLocaleString('en-IN')}</strong>
                </span>
              </div>

              {/* Primary Dual Actions: Add to Order & Direct WhatsApp */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Add to Order Button */}
                  <button
                    onClick={handleAddToOrder}
                    className={`w-full py-4 px-6 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-lg ${
                      isAdded
                        ? 'bg-emerald-700 text-white'
                        : 'bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950'
                    }`}
                  >
                    <BagIcon className="w-5 h-5" />
                    <span>{isAdded ? 'Added to Bag! ✓' : 'Add to Order List'}</span>
                  </button>

                  {/* Direct WhatsApp Order Button */}
                  <button
                    onClick={handleDirectWhatsApp}
                    className="w-full py-4 px-6 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-md hover:shadow-lg"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-emerald-300" />
                    <span>Order on WhatsApp Now</span>
                  </button>
                </div>

                <p className="text-center text-xs text-ivory-800">
                  💬 Prefer multiple items? Click <strong>Add to Order List</strong> to build your inquiry bag, or use <strong>Order on WhatsApp</strong> for instant direct purchase of this bangle.
                </p>
              </div>

              {/* Guarantees Grid */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-ivory-200 text-center text-xs text-ivory-900">
                <div className="p-3 rounded-xl bg-white border border-gold-200">
                  <TruckIcon className="w-5 h-5 text-gold-600 mx-auto mb-1" />
                  <strong className="block text-[11px]">Insured Courier</strong>
                  <span className="text-[10px] text-ivory-700">3-5 Days India-wide</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-gold-200">
                  <RulerIcon className="w-5 h-5 text-gold-600 mx-auto mb-1" />
                  <strong className="block text-[11px]">Free Size Exchange</strong>
                  <span className="text-[10px] text-ivory-700">Fit guaranteed</span>
                </div>
                <div className="p-3 rounded-xl bg-white border border-gold-200">
                  <AwardIcon className="w-5 h-5 text-gold-600 mx-auto mb-1" />
                  <strong className="block text-[11px]">100% Handmade</strong>
                  <span className="text-[10px] text-ivory-700">Designed by Shruti</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Tabs: Specifications, Artisan Story, Care Guide */}
          <div className="bg-white rounded-3xl border border-gold-300 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-4 border-b border-ivory-200 pb-4 overflow-x-auto">
              <button
                onClick={() => setActiveTab('specifications')}
                className={`text-sm sm:text-base font-serif font-bold pb-2 relative transition-colors whitespace-nowrap ${
                  activeTab === 'specifications'
                    ? 'text-maroon-950 after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2.5px] after:bg-gold-500'
                    : 'text-ivory-700 hover:text-maroon-900'
                }`}
              >
                Bangle Details
              </button>

              <button
                onClick={() => setActiveTab('artisan')}
                className={`text-sm sm:text-base font-serif font-bold pb-2 relative transition-colors whitespace-nowrap ${
                  activeTab === 'artisan'
                    ? 'text-maroon-950 after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2.5px] after:bg-gold-500'
                    : 'text-ivory-700 hover:text-maroon-900'
                }`}
              >
                Handmade Design Story
              </button>

              <button
                onClick={() => setActiveTab('care')}
                className={`text-sm sm:text-base font-serif font-bold pb-2 relative transition-colors whitespace-nowrap ${
                  activeTab === 'care'
                    ? 'text-maroon-950 after:content-[\'\'] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2.5px] after:bg-gold-500'
                    : 'text-ivory-700 hover:text-maroon-900'
                }`}
              >
                Care & Maintenance
              </button>
            </div>

            {/* Tab 1: Specifications */}
            {activeTab === 'specifications' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <p className="text-sm text-ivory-800 leading-relaxed">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm pt-2">
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Product Code:</span>
                    <span className="font-mono font-bold text-maroon-900">{product.code}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Base Metal:</span>
                    <span className="font-bold text-maroon-900">{product.specifications.baseMetal}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Plating / Finish:</span>
                    <span className="font-bold text-maroon-900">{product.specifications.plating}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Weight:</span>
                    <span className="font-bold text-maroon-900">~{product.specifications.weightGrams} grams</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Stone Setting:</span>
                    <span className="font-bold text-maroon-900">{product.specifications.stoneType}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Closure Mechanism:</span>
                    <span className="font-bold text-maroon-900">{product.specifications.closureType}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Package Contents:</span>
                    <span className="font-bold text-maroon-900">{product.specifications.packageContents}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-ivory-50 border border-ivory-200 flex justify-between">
                    <span className="text-ivory-700 font-medium">Designed & Made By:</span>
                    <span className="font-bold text-maroon-900">{product.specifications.artisanLocation}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Artisan Story */}
            {activeTab === 'artisan' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="p-4 rounded-2xl bg-gold-50/50 border border-gold-300">
                  <h4 className="font-serif font-bold text-base text-maroon-900 mb-2 flex items-center gap-2">
                    <SparklesIcon className="w-4 h-4 text-gold-600" />
                    <span>Handmade by Shruti: {product.name}</span>
                  </h4>
                  <p className="text-sm text-ivory-800 leading-relaxed">
                    {product.artisanStory}
                  </p>
                </div>

                <div className="text-xs sm:text-sm text-ivory-800 leading-relaxed space-y-2">
                  <p>
                    Every bangle is individually designed and handcrafted by Shruti. We focus on neat hand finishing, secure stone placement, and comfortable sizing tailored for your festive moments and celebrations.
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-gradient-to-r from-purple-50 via-pink-50 to-rose-50 border border-pink-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                      <InstagramIcon className="w-4 h-4 text-pink-600" />
                    </div>
                    <div>
                      <span className="font-bold text-xs sm:text-sm text-maroon-950 block">
                        Watch Making Reels on Instagram
                      </span>
                      <span className="text-[11px] text-ivory-700 block">
                        See Shruti wrapping silk threads and hand-setting stones
                      </span>
                    </div>
                  </div>
                  <a
                    href={STORE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold text-xs whitespace-nowrap transition-colors"
                  >
                    @{STORE_CONTACT.instagramHandle}
                  </a>
                </div>
              </div>
            )}

            {/* Tab 3: Care Guide */}
            {activeTab === 'care' && (
              <div className="space-y-4 animate-in fade-in duration-200 text-xs sm:text-sm text-ivory-800 leading-relaxed">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-ivory-50 border border-ivory-200">
                    <h5 className="font-bold text-maroon-900 mb-1">What to Avoid</h5>
                    <ul className="list-disc list-inside space-y-1 text-ivory-700">
                      <li>Direct exposure to perfumes, deodorant, and hairspray</li>
                      <li>Wearing during swimming, workouts, or heavy dishwashing</li>
                      <li>Harsh chemical cleaners or boiling water</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-ivory-50 border border-ivory-200">
                    <h5 className="font-bold text-maroon-900 mb-1">How to Preserve Shine</h5>
                    <ul className="list-disc list-inside space-y-1 text-ivory-700">
                      <li>Gently wipe with soft muslin or microfiber after wearing</li>
                      <li>Store individually in the provided velvet pouch</li>
                      <li>Keep in an airtight zip container away from direct sunlight</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Related Products Showcase */}
          {relatedProducts.length > 0 && (
            <div className="space-y-6 pt-8 border-t border-gold-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-maroon-950">
                    Complementary Handcrafted Bangles
                  </h3>
                  <p className="text-xs sm:text-sm text-ivory-800">
                    Curated designs that pair seamlessly with {product.name}
                  </p>
                </div>

                <Link
                  href="/#catalog"
                  className="text-xs font-bold text-maroon-800 hover:text-maroon-950 underline underline-offset-4"
                >
                  View All Bangles →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </>
  );
}
