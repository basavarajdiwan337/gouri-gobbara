'use client';

import React from 'react';
import { ProductCategory } from '@/types';
import { CATEGORIES, getLocalizedCategory } from '@/data/products';
import { SearchIcon, CloseIcon } from '@/components/icons';
import { useLanguage } from '@/context/LanguageContext';

interface CategoryFilterProps {
  activeCategory: ProductCategory | 'all';
  onSelectCategory: (category: ProductCategory | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  totalResults: number;
}

export function CategoryFilter({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  totalResults,
}: CategoryFilterProps) {
  const { language, t } = useLanguage();

  return (
    <div className="space-y-6">
      {/* Search and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center justify-between">
        {/* Search input with live clear */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-forest-600">
            <SearchIcon className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('catalog_search_placeholder')}
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-soil-300 bg-white text-sm text-soil-900 placeholder:text-soil-400 focus:outline-hidden focus:ring-2 focus:ring-forest-500 focus:border-forest-500 shadow-xs transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-soil-400 hover:text-soil-700 transition-colors"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort and Results Counter */}
        <div className="flex items-center gap-3 justify-between sm:justify-end">
          <span className="text-xs text-soil-600 font-medium">
            <strong>{totalResults}</strong> {totalResults === 1 ? (language === 'en' ? 'product' : 'ಉತ್ಪನ್ನ') : t('catalog_products_count')}
          </span>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-soil-600 font-medium hidden md:inline">
              {language === 'en' ? 'Sort by:' : 'ವರ್ಗೀಕರಣ:'}
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="py-2 px-3 text-xs rounded-xl border border-soil-300 bg-white text-soil-800 font-medium focus:outline-hidden focus:ring-2 focus:ring-forest-500 shadow-xs cursor-pointer"
            >
              <option value="featured">{t('catalog_sort_featured')}</option>
              <option value="price-asc">{t('catalog_sort_price_low')}</option>
              <option value="price-desc">{t('catalog_sort_price_high')}</option>
              <option value="discount">{t('catalog_sort_discount')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => onSelectCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shadow-xs ${
            activeCategory === 'all'
              ? 'bg-forest-800 text-white shadow-xs'
              : 'bg-white text-soil-700 hover:bg-forest-50 border border-soil-200'
          }`}
        >
          {t('catalog_all')}
        </button>

        {CATEGORIES.map((rawCat) => {
          const cat = getLocalizedCategory(rawCat, language);
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shadow-xs ${
                isActive
                  ? 'bg-forest-800 text-white shadow-xs'
                  : 'bg-white text-soil-700 hover:bg-forest-50 border border-soil-200'
              }`}
            >
              {cat.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
