'use client';

import React from 'react';
import { useOrder } from '@/context/OrderContext';
import { WhatsAppIcon, BagIcon, CheckIcon, InstagramIcon } from '@/components/icons';
import { STORE_CONTACT } from '@/data/products';

export function WhatsAppOrderBanner() {
  const { totalItems, openDrawer } = useOrder();

  return (
    <section
      style={{ backgroundColor: '#022c22', color: '#faf8f5' }}
      className="py-10 sm:py-12 bg-emerald-950 text-ivory-50 border-b border-gold-400 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-mandala-dark opacity-20 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-950 rounded-2xl border-2 border-gold-400 p-6 sm:p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold">
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>Direct WhatsApp Ordering</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white">
                How Ordering Handmade Bangles on WhatsApp Works
              </h2>

              <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-2xl">
                All bangles are handcrafted by Shruti. When you place an order, your selected designs, colors, and wrist sizes are directly sent to WhatsApp for personal confirmation and quick dispatch.
              </p>

              {/* 3 Step Visual Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
                <div className="p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-600/30 flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-gold-400 text-maroon-950 font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <strong className="block text-gold-300">Select Designs & Sizes</strong>
                    <span className="text-emerald-200/80">Add desired bangles to your Order Bag</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-600/30 flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-gold-400 text-maroon-950 font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <strong className="block text-gold-300">Click &apos;Order on WhatsApp&apos;</strong>
                    <span className="text-emerald-200/80">Generates instant formatted inquiry text</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-950/70 border border-emerald-600/30 flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-gold-400 text-maroon-950 font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <strong className="block text-gold-300">Direct Confirmation</strong>
                    <span className="text-emerald-200/80">Shruti confirms size, delivery date & UPI payment</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center gap-3 bg-emerald-950/80 p-6 rounded-2xl border border-gold-400/50 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-700/60 border-2 border-emerald-400 flex items-center justify-center text-emerald-300 shadow-md">
                <WhatsAppIcon className="w-8 h-8" />
              </div>

              <span className="text-xs text-emerald-200">
                Direct WhatsApp Support Line
              </span>
              <span className="font-mono text-sm font-bold text-gold-300">
                {STORE_CONTACT.phone}
              </span>

              {totalItems > 0 ? (
                <button
                  onClick={openDrawer}
                  className="w-full mt-2 py-3 px-4 rounded-xl bg-gold-400 hover:bg-gold-300 text-maroon-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <BagIcon className="w-4 h-4 text-maroon-950" />
                  <span>Review {totalItems} Items & Send</span>
                </button>
              ) : (
                <a
                  href={`https://wa.me/${STORE_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                    'Namaste Shruti! I am browsing your bangle catalog and would like to ask about custom handmade designs.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full mt-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4 text-emerald-200" />
                  <span>Chat With Shruti Now</span>
                </a>
              )}

              <p className="text-[11px] text-emerald-300/70 flex items-center gap-1 mt-1">
                <CheckIcon className="w-3.5 h-3.5 text-emerald-400" />
                <span>Instant response within 15 minutes</span>
              </p>

              <a
                href={STORE_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2.5 py-2 px-3 rounded-xl bg-emerald-950/80 hover:bg-emerald-950 border border-gold-400/40 text-gold-200 font-medium text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-pink-300" />
                <span>See Reels & Designs on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
