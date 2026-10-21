'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CATEGORIES, getLocalizedCategory } from '@/data/products';
import { SparklesIcon, ChevronRightIcon } from '@/components/icons';
import { useLanguage } from '@/context/LanguageContext';

export function CategoriesSection() {
  const { language, t } = useLanguage();

  return (
    <section id="categories" className="py-12 sm:py-16 bg-white border-b border-soil-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-50 border border-forest-200 text-forest-800 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-forest-600" />
            <span>{t('cat_section_title')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-soil-950">
            {language === 'en' ? 'Gouri Gobbara Product Categories' : 'ಗೌರಿ ಗೊಬ್ಬರ ಉತ್ಪನ್ನ ವಿಭಾಗಗಳು'}
          </h2>
          <p className="text-sm sm:text-base text-soil-600 leading-relaxed">
            {t('cat_section_subtitle')}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((rawCat) => {
            const cat = getLocalizedCategory(rawCat, language);
            return (
              <Link
                key={cat.id}
                href={`/#catalog`}
                className="agricultural-card bg-soil-50/80 rounded-2xl border border-soil-200 p-5 flex flex-col justify-between group overflow-hidden relative shadow-xs hover:border-forest-600/40"
              >
                {/* Badge & Action */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-forest-800 text-forest-100 shadow-xs">
                    {cat.badge}
                  </span>
                  <span className="text-xs text-forest-700 font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>{language === 'en' ? 'View' : 'ವೀಕ್ಷಿಸಿ'}</span>
                    <ChevronRightIcon className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Artwork Representation */}
                <div className="relative aspect-square w-28 h-28 mx-auto my-3 rounded-2xl bg-white border border-soil-200 shadow-xs group-hover:scale-105 transition-transform duration-300 overflow-hidden p-3 flex items-center justify-center">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    width={112}
                    height={112}
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                {/* Content */}
                <div className="text-center mt-3 space-y-1.5">
                  <span className="text-[11px] font-bold text-forest-700 tracking-wider uppercase">
                    {cat.tagline}
                  </span>
                  <h3 className="text-base font-bold text-soil-950 group-hover:text-forest-800 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-soil-600 line-clamp-3 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
