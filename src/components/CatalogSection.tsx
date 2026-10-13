'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { BangleCategory, Product } from '@/types';
import { PRODUCTS } from '@/data/products';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ProductCard } from '@/components/ProductCard';
import { SparklesIcon } from '@/components/icons';

export function CatalogSection() {
  const [productList, setProductList] = useState<Product[]>(PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<BangleCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products) && data.products.length > 0) {
          setProductList(data.products);
        }
      })
      .catch(() => {});
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    const result = [...productList].filter((product) => {
      // Category filter
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesCode = product.code.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesCategory = product.categoryName.toLowerCase().includes(q);
        const matchesSubtitle = product.subtitle.toLowerCase().includes(q);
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
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return 0;
        });
        break;
    }

    return result;
  }, [productList, activeCategory, searchQuery, sortBy]);

  return (
    <section id="catalog" className="py-10 sm:py-14 bg-ivory-50 text-ivory-900 border-b border-gold-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-100 border border-gold-300 text-maroon-900 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-gold-600" />
            <span>Handmade Bangle Catalog</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon-950">
            Handcrafted Bangle Designs
          </h2>
          <p className="text-sm sm:text-base text-ivory-800 leading-relaxed">
            Every bangle is designed and made by hand by Shruti. Add designs to your order list and connect directly with Shruti on WhatsApp for custom wrist sizing and orders.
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

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center bg-white rounded-3xl border border-gold-300 shadow-sm space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto rounded-full bg-ivory-100 flex items-center justify-center text-gold-600">
              <SparklesIcon className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-xl font-bold text-maroon-950">No Bangles Found</h3>
            <p className="text-xs sm:text-sm text-ivory-800">
              No handcrafted designs matched your search &quot;{searchQuery}&quot;. Try selecting another category or reset your filters.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-gold-300 text-xs font-semibold transition-colors"
            >
              Reset Filters & Show All Bangles
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
