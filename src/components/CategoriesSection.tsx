import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES } from '@/data/products';
import { SparklesIcon, ChevronRightIcon } from '@/components/icons';

export function CategoriesSection() {
  return (
    <section id="categories" className="py-10 sm:py-14 bg-white border-b border-gold-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-emerald-600" />
            <span>Handmade Bangle Collections</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950">
            Signature Bangle Collections
          </h2>
          <p className="text-sm sm:text-base text-ivory-800 leading-relaxed">
            Discover handcrafted bangle sets designed and made by hand by Shruti with vibrant silk threads, glittering kundan, and delicate mirror details.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/#catalog`}
              className="jewelry-card bg-ivory-50/70 rounded-2xl border border-gold-300/80 p-6 flex flex-col justify-between group overflow-hidden relative"
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-maroon-800 text-gold-300 border border-gold-400/40">
                  {cat.badge}
                </span>
                <span className="text-xs text-gold-600 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  <span>Explore</span>
                  <ChevronRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>

              {/* Artwork Representation */}
              <div className="relative aspect-square w-36 h-36 mx-auto my-2 rounded-2xl bg-white border border-gold-300 shadow-md group-hover:scale-105 transition-transform duration-300 overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover"
                  sizes="144px"
                />
              </div>

              {/* Content */}
              <div className="text-center mt-4 space-y-1.5">
                <span className="text-[11px] font-semibold text-emerald-800 tracking-wider uppercase">
                  {cat.tagline}
                </span>
                <h3 className="font-serif text-xl font-bold text-maroon-950 group-hover:text-maroon-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-ivory-800 leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
