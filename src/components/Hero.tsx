'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useOrder } from '@/context/OrderContext';
import {
  WhatsAppIcon,
  SparklesIcon,
  RulerIcon,
  AwardIcon,
  TruckIcon,
  BagIcon,
} from '@/components/icons';
import { STORE_CONTACT, PRODUCTS } from '@/data/products';
import { SizeGuideModal } from '@/components/SizeGuideModal';

export function Hero() {
  const { addToOrder } = useOrder();
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const showcaseProduct = PRODUCTS[0]; // Shri Lakshmi Devi Antique Temple Kada

  return (
    <>
      <section
        style={{ backgroundColor: '#3b0911', color: '#faf8f5' }}
        className="relative overflow-hidden bg-maroon-900 text-ivory-50 border-b-2 border-gold-400"
      >
        {/* Decorative Mandala & Gradient Background */}
        <div className="absolute inset-0 bg-mandala-dark opacity-35 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Handcrafted Copy & CTAs */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-4 text-center lg:text-left">
              {/* Top Tagline Pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-maroon-950/90 border border-gold-400/50 text-gold-300 text-xs font-semibold backdrop-blur-sm shadow-sm">
                <SparklesIcon className="w-3.5 h-3.5 text-gold-400" />
                <span>Jai Bhavani Bangles • Handcrafted by Shruti</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Beautiful Handcrafted Bangles{' '}
                <span className="text-gold-gradient block sm:inline">Designed by Hand</span>
              </h1>

              {/* Subheading */}
              <p className="text-xs sm:text-sm lg:text-base text-ivory-100/90 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Every bangle is individually designed and handcrafted by Shruti. Featuring lustrous silk thread wrapping, sparkling kundan stones, and delicate mirror work—tailored to your exact wrist size.
              </p>

              {/* Trust Value Badges Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-[11px] sm:text-xs text-ivory-200">
                <div className="p-2 rounded-lg bg-maroon-950/70 border border-gold-500/20 backdrop-blur-sm flex items-center gap-1.5">
                  <AwardIcon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span className="font-medium text-left truncate">100% Handcrafted</span>
                </div>
                <div className="p-2 rounded-lg bg-maroon-950/70 border border-gold-500/20 backdrop-blur-sm flex items-center gap-1.5">
                  <SparklesIcon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span className="font-medium text-left truncate">Silk & Kundan</span>
                </div>
                <div className="p-2 rounded-lg bg-maroon-950/70 border border-gold-500/20 backdrop-blur-sm flex items-center gap-1.5">
                  <RulerIcon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                  <span className="font-medium text-left truncate">Sizes 2.2 to 2.10</span>
                </div>
                <div className="p-2 rounded-lg bg-maroon-950/70 border border-gold-500/20 backdrop-blur-sm flex items-center gap-1.5">
                  <TruckIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="font-medium text-left truncate">Pan-India Delivery</span>
                </div>
              </div>

              {/* Call-to-Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  href="/#catalog"
                  className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950 font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 text-center"
                >
                  <SparklesIcon className="w-4 h-4 text-maroon-950" />
                  <span>Explore Bangle Catalog</span>
                </Link>

                <a
                  href={`https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    'Namaste Shruti! I would like to inquire about your handcrafted bangles and custom designs.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 border border-emerald-500/40"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
                  <span>WhatsApp Shruti</span>
                </a>

                <button
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="text-xs text-ivory-200/90 hover:text-gold-300 underline underline-offset-4 px-2 py-1 transition-colors"
                >
                  Wrist Size Chart
                </button>
              </div>
            </div>

            {/* Right Column: Featured Heritage Showcase Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm bg-white rounded-2xl p-4 text-ivory-900 border-2 border-gold-400 shadow-xl overflow-hidden group">
                {/* Floating Ribbon */}
                <div className="absolute top-3 left-3 z-10 flex gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-maroon-800 text-gold-300 font-bold text-[11px] tracking-wide shadow-sm border border-gold-400/40">
                    Handmade by Shruti
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-800 text-emerald-100 font-semibold text-[11px] shadow-sm">
                    20% OFF
                  </span>
                </div>

                <div className="absolute top-3 right-3 z-10 font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-ivory-100 text-maroon-950 border border-gold-300">
                  {showcaseProduct.code}
                </div>

                {/* Showcase Image */}
                <div className="relative aspect-[4/3] sm:aspect-square w-full rounded-xl bg-ivory-100 overflow-hidden mt-5 mb-3 border border-gold-200">
                  <Image
                    src={showcaseProduct.image}
                    alt={showcaseProduct.name}
                    fill
                    priority
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 360px"
                  />
                </div>

                {/* Showcase Details */}
                <div className="space-y-2">
                  <div>
                    <span className="text-[10px] font-semibold text-emerald-800 uppercase tracking-wider block">
                      {showcaseProduct.categoryName}
                    </span>
                    <h3 className="font-serif font-bold text-base text-maroon-950 leading-snug line-clamp-1">
                      {showcaseProduct.name}
                    </h3>
                    <p className="text-xs text-ivory-800 line-clamp-1 mt-0.5">
                      {showcaseProduct.subtitle}
                    </p>
                  </div>

                  <div className="flex items-baseline justify-between pt-1.5 border-t border-ivory-200">
                    <div>
                      <span className="text-xl font-extrabold text-maroon-900">
                        ₹{showcaseProduct.discountedPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-ivory-700 line-through ml-1.5">
                        ₹{showcaseProduct.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                      Sizes: {showcaseProduct.sizes.join(', ')}
                    </span>
                  </div>

                  {/* Quick Card Action */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => addToOrder(showcaseProduct, showcaseProduct.sizes[0] || '2.6', 1)}
                      className="py-2 px-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-maroon-950 font-bold text-xs flex items-center justify-center gap-1 transition-all shadow-sm"
                    >
                      <BagIcon className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>

                    <Link
                      href={`/products/${showcaseProduct.id}`}
                      className="py-2 px-2.5 rounded-lg bg-maroon-900 hover:bg-maroon-800 text-gold-200 font-semibold text-xs flex items-center justify-center transition-all text-center"
                    >
                      <span>Details →</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </>
  );
}
