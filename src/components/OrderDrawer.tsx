'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useOrder } from '@/context/OrderContext';
import {
  BagIcon,
  CloseIcon,
  PlusIcon,
  MinusIcon,
  TrashIcon,
  WhatsAppIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '@/components/icons';

export function OrderDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromOrder,
    clearOrder,
    totalItems,
    subtotal,
    totalSavings,
    customerDetails,
    updateCustomerDetails,
    generateWhatsAppOrderUrl,
  } = useOrder();

  const [localName, setLocalName] = useState(customerDetails.name);
  const [localCity, setLocalCity] = useState(customerDetails.city);
  const [localNotes, setLocalNotes] = useState(customerDetails.notes);

  if (!isDrawerOpen) return null;

  const handleWhatsAppClick = () => {
    updateCustomerDetails({
      name: localName,
      city: localCity,
      notes: localNotes,
    });
    const url = generateWhatsAppOrderUrl({
      name: localName,
      city: localCity,
      notes: localNotes,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md sm:max-w-lg bg-ivory-50 text-ivory-900 shadow-2xl flex flex-col border-l-2 border-gold-400">
          {/* Header */}
          <div className="p-5 sm:p-6 bg-maroon-900 text-ivory-50 border-b border-gold-500/40 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-400/20 border border-gold-400 flex items-center justify-center text-gold-300">
                <BagIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-gold-200">
                  Your Order Inquiry Bag
                </h2>
                <p className="text-xs text-ivory-200/80">
                  {totalItems} {totalItems === 1 ? 'bangle item' : 'bangle items'} ready for WhatsApp inquiry
                </p>
              </div>
            </div>

            <button
              onClick={closeDrawer}
              aria-label="Close order list"
              className="p-2 text-ivory-200 hover:text-white hover:bg-maroon-800 rounded-full transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-full bg-ivory-200/60 border border-gold-300 flex items-center justify-center text-gold-600">
                  <BagIcon className="w-10 h-10" />
                </div>
                <h3 className="font-serif text-xl font-bold text-maroon-900">
                  Your Order List is Empty
                </h3>
                <p className="text-sm text-ivory-800 max-w-xs mx-auto">
                  Browse our handcrafted bangles and add your favorite designs with your wrist size to place a direct WhatsApp order.
                </p>
                <button
                  onClick={closeDrawer}
                  className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-maroon-800 hover:bg-maroon-900 text-gold-200 font-semibold text-sm transition-colors shadow-md"
                >
                  <SparklesIcon className="w-4 h-4" />
                  Explore Bangle Catalog
                </button>
              </div>
            ) : (
              <>
                {/* Product List */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-ivory-200 text-xs font-semibold uppercase tracking-wider text-ivory-800">
                    <span>Selected Items ({totalItems})</span>
                    <button
                      onClick={clearOrder}
                      className="text-maroon-700 hover:text-maroon-900 hover:underline flex items-center gap-1"
                    >
                      <TrashIcon className="w-3.5 h-3.5" />
                      Clear All
                    </button>
                  </div>

                  {items.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="p-3.5 sm:p-4 rounded-xl bg-white border border-gold-200 shadow-sm flex gap-3.5 items-start"
                    >
                      {/* Thumbnail */}
                      <Link
                        href={`/products/${item.product.id}`}
                        onClick={closeDrawer}
                        className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border border-gold-300 bg-ivory-100 shrink-0 relative group"
                      >
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                          sizes="80px"
                        />
                      </Link>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.product.id}`}
                            onClick={closeDrawer}
                            className="font-serif font-bold text-sm sm:text-base text-maroon-900 hover:text-maroon-700 line-clamp-1"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            onClick={() => removeFromOrder(item.product.id, item.size)}
                            aria-label={`Remove ${item.product.name} from order`}
                            className="text-ivory-700 hover:text-maroon-700 p-1 transition-colors"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ivory-800">
                          <span className="font-mono bg-ivory-200/70 px-1.5 py-0.5 rounded text-maroon-900 font-semibold">
                            {item.product.code}
                          </span>
                          <span className="bg-gold-100 text-gold-700 font-medium px-2 py-0.5 rounded-full border border-gold-300">
                            Size: {item.size}
                          </span>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between">
                          {/* Pricing */}
                          <div>
                            <span className="text-sm sm:text-base font-bold text-maroon-900">
                              ₹{(item.product.discountedPrice * item.quantity).toLocaleString('en-IN')}
                            </span>
                            {item.quantity > 1 && (
                              <span className="text-xs text-ivory-700 ml-1.5">
                                (₹{item.product.discountedPrice.toLocaleString('en-IN')} ea)
                              </span>
                            )}
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center border border-gold-300 rounded-lg bg-ivory-50 overflow-hidden">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.size, item.quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="p-1.5 hover:bg-gold-100 text-maroon-900 transition-colors"
                            >
                              <MinusIcon className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-bold text-maroon-950 font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.size, item.quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="p-1.5 hover:bg-gold-100 text-maroon-900 transition-colors"
                            >
                              <PlusIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Customer Details Form (Optional for WhatsApp message personalization) */}
                <div className="p-4 rounded-xl bg-white border border-gold-200/80 shadow-sm space-y-3">
                  <h4 className="font-serif font-bold text-sm text-maroon-900 flex items-center gap-1.5">
                    <span>Optional Delivery & Contact Details</span>
                  </h4>
                  <p className="text-xs text-ivory-800">
                    Add your name and city so Shruti can prepare your custom order and delivery estimate.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-ivory-800 mb-1">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        value={localName}
                        onChange={(e) => setLocalName(e.target.value)}
                        placeholder="e.g. Priya Sharma"
                        className="w-full text-xs p-2 rounded-lg border border-ivory-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none bg-ivory-50/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-ivory-800 mb-1">
                        Delivery City / Town
                      </label>
                      <input
                        type="text"
                        value={localCity}
                        onChange={(e) => setLocalCity(e.target.value)}
                        placeholder="e.g. Bengaluru, Mumbai, Delhi"
                        className="w-full text-xs p-2 rounded-lg border border-ivory-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none bg-ivory-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-ivory-800 mb-1">
                      Customization / Sizing Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={localNotes}
                      onChange={(e) => setLocalNotes(e.target.value)}
                      placeholder="e.g. Need urgent dispatch for wedding, or specific color matching."
                      className="w-full text-xs p-2 rounded-lg border border-ivory-200 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none bg-ivory-50/50"
                    />
                  </div>
                </div>

                {/* Trust Guarantee in Drawer */}
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
                  <ShieldCheckIcon className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                  <p>
                    <strong>Handmade Direct Order:</strong> No automatic card charge. You chat directly with Shruti on WhatsApp to confirm details, view photos, and pay securely via UPI.
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Footer Calculation & WhatsApp CTA */}
          {items.length > 0 && (
            <div className="p-5 sm:p-6 bg-white border-t border-gold-300 shadow-inner space-y-4">
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex justify-between text-ivory-800">
                  <span>Selected Bangle Items</span>
                  <span className="font-semibold">{totalItems} pieces</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Festive Discount Savings</span>
                    <span>- ₹{totalSavings.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-base sm:text-lg font-bold text-maroon-950 pt-2 border-t border-ivory-200">
                  <span>Estimated Total</span>
                  <span className="text-maroon-900">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Order on WhatsApp Primary Button */}
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-3.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-5 h-5 text-emerald-300" />
                <span>Order on WhatsApp Now</span>
              </button>

              <p className="text-center text-[11px] text-ivory-800">
                💬 Opens WhatsApp with your items, IDs, sizes, and pricing prefilled.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
