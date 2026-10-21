'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ProductCategory, Product } from '@/types';
import { PRODUCTS } from '@/data/products';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ProductCard } from '@/components/ProductCard';
import { SparklesIcon } from '@/components/icons';
import { useLanguage } from '@/context/LanguageContext';

export function CatalogSection() {
  const { t } = useLanguage();
  const [productList, setProductList] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const loadProducts = useCallback(() => {
    fetch(`/api/products?t=${Date.now()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products) && data.products.length > 0) {
          setProductList(data.products);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadProducts();

    const handleFocus = () => loadProducts();
    const handleUpdate = () => loadProducts();
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'gouri_products_updated') {
        loadProducts();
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
  }, [loadProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const result = [...productList].filter((product) => {
      // Category filter
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      // Search filter - searches both Kannada and English fields
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName =
          product.name.toLowerCase().includes(q) ||
          Boolean(product.nameEn && product.nameEn.toLowerCase().includes(q));
        const matchesCode = product.code.toLowerCase().includes(q);
        const matchesDesc =
          product.description.toLowerCase().includes(q) ||
          Boolean(product.descriptionEn && product.descriptionEn.toLowerCase().includes(q));
        const matchesCategory =
          product.categoryName.toLowerCase().includes(q) ||
          Boolean(product.categoryNameEn && product.categoryNameEn.toLowerCase().includes(q));
        const matchesSubtitle =
          product.subtitle.toLowerCase().includes(q) ||
          Boolean(product.subtitleEn && product.subtitleEn.toLowerCase().includes(q));

        if (!matchesName && !matchesCode && !matchesDesc && !matchesCategory && !matchesSubtitle) {
          return false;
        }
      }
      return true;
    });

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.discountedPrice - b.discountedPrice);
        break;
      case 'price-desc':
        result.sort((a, b) => b.discountedPrice - a.discountedPrice);
        break;
      case 'discount':
        result.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }

    return result;
  }, [productList, activeCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-12 sm:py-16 bg-soil-50 border-b border-soil-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-100 border border-forest-300 text-forest-900 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-forest-700" />
            <span>{t('catalog_title_prefix')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-soil-950">
            {t('catalog_title_highlight')}
          </h2>
          <p className="text-sm sm:text-base text-soil-600 leading-relaxed">
            {t('catalog_subtitle')}
          </p>
        </div>

        {/* Filter and Search Bar */}
        <CategoryFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          totalResults={filteredProducts.length}
        />

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center bg-white rounded-2xl border border-soil-200 max-w-md mx-auto p-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-soil-100 text-soil-400 mx-auto flex items-center justify-center">
              <SparklesIcon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-soil-900">
              {t('catalog_empty_title')}
            </h3>
            <p className="text-xs text-soil-500 leading-relaxed">
              {t('catalog_empty_desc')}
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-forest-700 text-white text-xs font-semibold hover:bg-forest-800 transition-colors"
            >
              {t('catalog_reset')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
