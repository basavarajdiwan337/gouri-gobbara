'use client';

import React from 'react';
import { BangleCategory } from '@/types';
import { CATEGORIES } from '@/data/products';
import { SearchIcon, CloseIcon } from '@/components/icons';

interface CategoryFilterProps {
  activeCategory: BangleCategory | 'all';
  onSelectCategory: (category: BangleCategory | 'all') => void;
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
  return (
    <div className="space-y-6">
      {/* Search and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center justify-between">
        {/* Search input with live clear */}
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-600">
            <SearchIcon className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by bangle name, product code (e.g. JB-LTS-101), or stone..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-gold-300 bg-white text-sm text-ivory-900 placeholder:text-ivory-700/60 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-gold-500 shadow-sm transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-ivory-700 hover:text-maroon-900 transition-colors"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort and Results Counter */}
        <div className="flex items-center gap-3 justify-between sm:justify-end">
          <span className="text-xs text-ivory-800 font-medium">
            <strong>{totalResults}</strong> {totalResults === 1 ? 'Design' : 'Designs'} Found
          </span>

          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-ivory-800 font-medium whitespace-nowrap">
              Sort By:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="text-xs font-semibold py-2 px-3 rounded-lg border border-gold-300 bg-white text-maroon-950 focus:outline-none focus:ring-1 focus:ring-gold-500 shadow-sm cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        <button
          onClick={() => onSelectCategory('all')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shadow-sm ${
            activeCategory === 'all'
              ? 'bg-maroon-900 text-gold-300 border-2 border-gold-400 shadow-md scale-102'
              : 'bg-white text-ivory-900 border border-gold-200 hover:border-gold-400 hover:bg-gold-50/60'
          }`}
        >
          All Collections
        </button>

        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all shadow-sm ${
                isActive
                  ? 'bg-maroon-900 text-gold-300 border-2 border-gold-400 shadow-md scale-102'
                  : 'bg-white text-ivory-900 border border-gold-200 hover:border-gold-400 hover:bg-gold-50/60'
              }`}
            >
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
