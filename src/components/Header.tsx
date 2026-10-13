'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useOrder } from '@/context/OrderContext';
import {
  BagIcon,
  WhatsAppIcon,
  InstagramIcon,
  RulerIcon,
  MenuIcon,
  CloseIcon,
  SparklesIcon,
  PhoneIcon,
} from '@/components/icons';
import { STORE_CONTACT } from '@/data/products';
import { SizeGuideModal } from '@/components/SizeGuideModal';

export function Header() {
  const { totalItems, openDrawer } = useOrder();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  return (
    <>
      {/* Top Festive Announcement Bar */}
      <div
        style={{ backgroundColor: '#28050a' }}
        className="bg-maroon-950 text-gold-300 text-xs py-1.5 px-4 border-b border-gold-500/30"
      >
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span>
              <strong>Festive Season:</strong> Up to 25% Off on Handcrafted Bangle Sets • Pan-India Delivery
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[11px] text-ivory-200/80">
            <a
              href={STORE_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-300 flex items-center gap-1 transition-colors"
              title="Shruti's Instagram Profile"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-gold-400" />
              <span>@{STORE_CONTACT.instagramHandle}</span>
            </a>
            <span className="hidden md:inline">•</span>
            <a
              href={`tel:${STORE_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="hover:text-gold-300 flex items-center gap-1 transition-colors hidden sm:flex"
            >
              <PhoneIcon className="w-3 h-3 text-gold-400" />
              <span>{STORE_CONTACT.phone}</span>
            </a>
            <span className="hidden md:inline">•</span>
            <button
              onClick={() => setIsSizeGuideOpen(true)}
              className="hover:text-gold-300 flex items-center gap-1 transition-colors underline decoration-gold-400/50 underline-offset-2"
            >
              <RulerIcon className="w-3 h-3 text-gold-400" />
              <span>Wrist Size Chart</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Brand Header */}
      <header
        style={{ backgroundColor: '#3b0911' }}
        className="sticky top-0 z-40 bg-maroon-900/95 backdrop-blur-md text-ivory-50 border-b-2 border-gold-400 shadow-xl transition-all"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18">
            {/* Logo and Brand Title */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-gold-400 p-0.5 bg-maroon-950 shadow-md group-hover:scale-105 transition-transform shrink-0">
                <Image
                  src="/images/logo.svg"
                  alt="Jai Bhavani Handmade Jewelry Logo"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <span className="block font-serif text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-gold-gradient group-hover:opacity-95 transition-opacity leading-tight">
                  Jai Bhavani
                </span>
                <span className="block text-[9px] sm:text-[10px] tracking-[0.18em] uppercase font-sans text-ivory-200/90 font-medium">
                  Handmade Bangles by Shruti
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium">
              <Link
                href="/"
                className="text-ivory-100 hover:text-gold-300 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-400 hover:after:w-full after:transition-all"
              >
                Home
              </Link>
              <Link
                href="/#catalog"
                className="text-ivory-100 hover:text-gold-300 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-400 hover:after:w-full after:transition-all"
              >
                Bangle Catalog
              </Link>
              <Link
                href="/#categories"
                className="text-ivory-100 hover:text-gold-300 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-400 hover:after:w-full after:transition-all"
              >
                Collections
              </Link>
              <Link
                href="/#craftsmanship"
                className="text-ivory-100 hover:text-gold-300 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold-400 hover:after:w-full after:transition-all"
              >
                Handmade Craft
              </Link>
              <button
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-ivory-100 hover:text-gold-300 transition-colors py-1 flex items-center gap-1.5"
              >
                <RulerIcon className="w-4 h-4 text-gold-400" />
                <span>Size Guide</span>
              </button>
            </nav>

            {/* Header Actions */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              {/* Instagram Quick Link */}
              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-purple-900/60 via-pink-900/60 to-rose-900/60 hover:from-purple-900/80 hover:to-rose-900/80 border border-gold-400/40 text-gold-200 text-xs font-semibold transition-all hover:shadow-md"
                title="Visit Shruti's Instagram Profile"
              >
                <InstagramIcon className="w-4 h-4 text-pink-300" />
                <span>Instagram</span>
              </a>

              {/* WhatsApp Quick Link */}
              <a
                href={`https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  'Namaste Shruti! I am browsing Jai Bhavani Bangles website and would like to ask about your handcrafted bangles.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-700/80 hover:bg-emerald-700 border border-emerald-500/50 text-white text-xs font-semibold transition-all hover:shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-300" />
                <span>WhatsApp Us</span>
              </a>

              {/* Order Bag Button */}
              <button
                onClick={openDrawer}
                className="relative flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950 font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                aria-label={`View temporary order list containing ${totalItems} items`}
              >
                <BagIcon className="w-4 h-4 sm:w-5 sm:h-5 text-maroon-950" />
                <span className="hidden sm:inline">Order Bag</span>
                {totalItems > 0 && (
                  <span className="w-5 h-5 rounded-full bg-maroon-900 text-gold-300 text-xs font-bold flex items-center justify-center border border-gold-300 animate-pulse">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gold-300 hover:text-white hover:bg-maroon-800 rounded-lg transition-colors"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-maroon-950 border-t border-gold-500/30 px-4 py-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col space-y-3 text-sm font-medium">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 py-2 border-b border-maroon-800"
              >
                Home
              </Link>
              <Link
                href="/#catalog"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 py-2 border-b border-maroon-800"
              >
                Bangle Catalog
              </Link>
              <Link
                href="/#categories"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 py-2 border-b border-maroon-800"
              >
                Collections
              </Link>
              <Link
                href="/#craftsmanship"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-ivory-100 hover:text-gold-300 py-2 border-b border-maroon-800"
              >
                Handmade Craft
              </Link>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSizeGuideOpen(true);
                }}
                className="text-left text-ivory-100 hover:text-gold-300 py-2 border-b border-maroon-800 flex items-center gap-2"
              >
                <RulerIcon className="w-4 h-4 text-gold-400" />
                <span>Bangle Size Guide</span>
              </button>
            </nav>

            <div className="pt-2 space-y-2">
              <a
                href={`https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                  'Namaste Shruti! I am browsing Jai Bhavani Bangles website and would like to ask about your handcrafted bangles.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-300" />
                <span>Direct WhatsApp Inquiry</span>
              </a>

              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-900/80 via-pink-900/80 to-rose-900/80 border border-gold-400/40 text-gold-200 font-semibold text-xs flex items-center justify-center gap-2 shadow-md"
              >
                <InstagramIcon className="w-4 h-4 text-pink-300" />
                <span>Follow @{STORE_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Size Guide Modal instance */}
      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </>
  );
}
