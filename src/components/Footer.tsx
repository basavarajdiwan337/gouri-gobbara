'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { STORE_CONTACT, CATEGORIES } from '@/data/products';
import {
  WhatsAppIcon,
  PhoneIcon,
  InstagramIcon,
  MapPinIcon,
  ClockIcon,
  RulerIcon,
  ShieldCheckIcon,
} from '@/components/icons';
import { SizeGuideModal } from '@/components/SizeGuideModal';

export function Footer() {
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  return (
    <>
      <footer className="bg-maroon-950 text-ivory-100 border-t-2 border-gold-400 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Col 1 & 2: Brand Identity */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border-2 border-gold-400 p-0.5 bg-maroon-900 shrink-0">
                  <Image
                    src="/images/logo.svg"
                    alt="Jai Bhavani Handmade Jewelry"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">
                    Jai Bhavani
                  </h3>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-ivory-200/80 font-medium">
                    Handmade Bangles by Shruti
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-ivory-200/90 leading-relaxed max-w-sm">
                Beautiful handcrafted bangles designed and made by hand by Shruti. Embellished with lustrous silk threads, radiant kundan stones, and delicate mirror work.
              </p>

              {/* Instagram Follow Badge */}
              <div className="pt-1">
                <a
                  href={STORE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-purple-900/80 via-pink-900/80 to-rose-900/80 hover:from-purple-900 hover:to-rose-900 border border-gold-400/40 text-gold-200 text-xs font-semibold transition-all shadow-md group"
                >
                  <InstagramIcon className="w-4 h-4 text-pink-300 group-hover:scale-110 transition-transform" />
                  <span>Follow @{STORE_CONTACT.instagramHandle}</span>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs text-gold-300">
                <span className="px-3 py-1 rounded-full bg-maroon-900 border border-gold-400/30 flex items-center gap-1.5">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-gold-400" />
                  100% Handcrafted
                </span>
                <span className="px-3 py-1 rounded-full bg-maroon-900 border border-gold-400/30 flex items-center gap-1.5">
                  <ShieldCheckIcon className="w-3.5 h-3.5 text-gold-400" />
                  Skin-Friendly & Lightweight
                </span>
              </div>
            </div>

            {/* Col 3: Signature Collections */}
            <div className="space-y-3">
              <h4 className="font-serif text-base font-bold text-gold-300 uppercase tracking-wider text-xs">
                Collections
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-ivory-200/80">
                {CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href="/#catalog"
                      className="hover:text-gold-300 transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Customer Guidance */}
            <div className="space-y-3">
              <h4 className="font-serif text-base font-bold text-gold-300 uppercase tracking-wider text-xs">
                Sizing & Care
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-ivory-200/80">
                <li>
                  <button
                    onClick={() => setIsSizeGuideOpen(true)}
                    className="hover:text-gold-300 transition-colors flex items-center gap-1 text-left"
                  >
                    <RulerIcon className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                    <span>Indian Bangle Size Chart</span>
                  </button>
                </li>
                <li>
                  <Link href="/#craftsmanship" className="hover:text-gold-300 transition-colors">
                    Handmade Craft Process
                  </Link>
                </li>
                <li>
                  <span className="block text-ivory-300/70 text-xs">
                    Jewelry Care: Keep away from perfumes and water; store safely in a pouch.
                  </span>
                </li>
                <li>
                  <span className="block text-ivory-300/70 text-xs">
                    Dispatch: Express courier delivery across India.
                  </span>
                </li>
              </ul>
            </div>

            {/* Col 5: Store & WhatsApp Inquiry */}
            <div className="space-y-3">
              <h4 className="font-serif text-base font-bold text-gold-300 uppercase tracking-wider text-xs">
                Handmade Studio & Inquiries
              </h4>
              <ul className="space-y-2.5 text-xs text-ivory-200/80">
                <li className="flex items-start gap-2">
                  <MapPinIcon className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                  <span>{STORE_CONTACT.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <PhoneIcon className="w-4 h-4 text-gold-400 shrink-0" />
                  <a
                    href={`tel:${STORE_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-gold-300 font-mono"
                  >
                    {STORE_CONTACT.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <ClockIcon className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>{STORE_CONTACT.operatingHours}</span>
                </li>
                <li className="flex items-center gap-2">
                  <InstagramIcon className="w-4 h-4 text-pink-400 shrink-0" />
                  <a
                    href={STORE_CONTACT.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-300 transition-colors"
                  >
                    @{STORE_CONTACT.instagramHandle}
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href={`https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                      'Namaste Shruti! I would like to inquire about your handcrafted bangle catalog.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs transition-colors shadow-md"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-emerald-200" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Copyright & Guarantee Strip */}
          <div className="pt-8 border-t border-gold-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-300/70 text-center sm:text-left">
            <p>
              © 2026 Jai Bhavani Bangles. All rights reserved. Handcrafted by Shruti.
            </p>
            <p className="flex items-center gap-2">
              <span>Handmade with Care by Shruti</span>
              <span>•</span>
              <Link href="/admin" className="hover:text-gold-300 transition-colors underline decoration-gold-400/40">
                Studio Admin Login
              </Link>
            </p>
          </div>
        </div>
      </footer>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </>
  );
}
