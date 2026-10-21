'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useOrder } from '@/context/OrderContext';
import { useLanguage } from '@/context/LanguageContext';
import { getLocalizedProduct } from '@/data/products';
import { ProductImage } from '@/components/ProductImage';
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
    isWhatsAppConfigured,
  } = useOrder();

  const { language, t } = useLanguage();

  const [localName, setLocalName] = useState(customerDetails.name);
  const [localPhone, setLocalPhone] = useState(customerDetails.phone || '');
  const [localCity, setLocalCity] = useState(customerDetails.city);
  const [localAddress, setLocalAddress] = useState(customerDetails.deliveryAddress || '');
  const [localNotes, setLocalNotes] = useState(customerDetails.notes || '');

  if (!isDrawerOpen) return null;

  const handleWhatsAppClick = () => {
    if (!isWhatsAppConfigured) {
      alert(
        language === 'en'
          ? 'Gouri Gobbara WhatsApp ordering number is being configured. Please contact our phone number directly.'
          : 'ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) WhatsApp ordering number is being configured. Please contact our phone number directly.'
      );
      return;
    }

    const payload = {
      name: localName,
      phone: localPhone,
      city: localCity,
      deliveryAddress: localAddress,
      notes: localNotes,
    };

    updateCustomerDetails(payload);

    const url = generateWhatsAppOrderUrl(payload, language);

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-soil-200">
          {/* Drawer Header */}
          <div className="p-4 sm:p-5 bg-forest-950 text-white flex items-center justify-between border-b border-forest-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-forest-800 flex items-center justify-center text-forest-200">
                <BagIcon className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white leading-tight">
                  {t('drawer_title')}
                </h2>
                <p className="text-xs text-forest-300">
                  {totalItems} {totalItems === 1 ? (language === 'en' ? 'pack added' : 'ಉತ್ಪನ್ನ ಸೇರಿಸಲಾಗಿದೆ') : (language === 'en' ? 'packs added' : 'ಉತ್ಪನ್ನಗಳು ಸೇರಿಸಲಾಗಿದೆ')}
                </p>
              </div>
            </div>

            <button
              onClick={closeDrawer}
              aria-label="Close Order Bag"
              className="p-1.5 rounded-lg text-forest-300 hover:text-white hover:bg-forest-800 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
            {items.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-soil-100 text-soil-400 mx-auto flex items-center justify-center">
                  <BagIcon className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-soil-900">
                    {t('drawer_empty_title')}
                  </h3>
                  <p className="text-xs text-soil-500 max-w-xs mx-auto">
                    {t('drawer_empty_desc')}
                  </p>
                </div>
                <Link
                  href="/#catalog"
                  onClick={closeDrawer}
                  className="inline-block px-5 py-2.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold shadow-xs transition-colors"
                >
                  {t('drawer_btn_browse')}
                </Link>
              </div>
            ) : (
              <>
                {/* Items List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-soil-500 pb-1 border-b border-soil-100">
                    <span>{language === 'en' ? 'Selected Organic Manure' : 'ಆಯ್ಕೆಮಾಡಿದ ಗೊಬ್ಬರ'}</span>
                    <button
                      onClick={clearOrder}
                      className="text-earth-600 hover:text-earth-700 font-semibold"
                    >
                      {t('drawer_clear_all')}
                    </button>
                  </div>

                  {items.map((item) => {
                    const localizedProduct = getLocalizedProduct(item.product, language);
                    return (
                      <div
                        key={`${item.product.id}-${item.size}`}
                        className="p-3 rounded-xl border border-soil-200 bg-soil-50/60 flex gap-3 relative group"
                      >
                        {/* Product Thumbnail */}
                        <div className="relative w-16 h-14 rounded-lg bg-soil-100 border border-soil-200 shrink-0 overflow-hidden flex items-center justify-center">
                          <ProductImage
                            src={localizedProduct.image}
                            alt={localizedProduct.name}
                            productName={localizedProduct.name}
                            code={localizedProduct.code}
                            packSize={item.size}
                            isThumbnail={true}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs font-bold text-soil-900 truncate">
                              {localizedProduct.name}
                            </h4>
                            <button
                              onClick={() => removeFromOrder(item.product.id, item.size)}
                              className="text-soil-400 hover:text-earth-600 transition-colors p-0.5"
                              title="Remove"
                            >
                              <TrashIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-[11px] font-semibold text-forest-700">
                            {t('drawer_pack')} {item.size}
                          </div>

                          <div className="flex items-center justify-between pt-1">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-xs font-bold text-forest-900">
                                ₹{(localizedProduct.discountedPrice * item.quantity).toLocaleString('en-IN')}
                              </span>
                              <span className="text-[10px] text-soil-400">
                                (₹{localizedProduct.discountedPrice} × {item.quantity})
                              </span>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center border border-soil-300 rounded-lg bg-white overflow-hidden">
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.size, item.quantity - 1)
                                }
                                className="px-2 py-1 text-soil-600 hover:bg-soil-100 transition-colors"
                                aria-label="Decrease quantity"
                              >
                                <MinusIcon className="w-3 h-3" />
                              </button>
                              <span className="px-2 text-xs font-bold text-soil-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.product.id, item.size, item.quantity + 1)
                                }
                                className="px-2 py-1 text-soil-600 hover:bg-soil-100 transition-colors"
                                aria-label="Increase quantity"
                              >
                                <PlusIcon className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Optional Customer & Delivery Location Form */}
                <div className="pt-2 border-t border-soil-200 space-y-3">
                  <h4 className="text-xs font-bold text-soil-900 flex items-center gap-1.5">
                    <SparklesIcon className="w-3.5 h-3.5 text-forest-600" />
                    <span>{t('drawer_customer_info_title')}</span>
                  </h4>

                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="block text-[11px] font-medium text-soil-600 mb-1">
                        {t('drawer_customer_name')}
                      </label>
                      <input
                        type="text"
                        value={localName}
                        onChange={(e) => setLocalName(e.target.value)}
                        placeholder={t('drawer_customer_name_placeholder')}
                        className="w-full px-3 py-2 rounded-lg border border-soil-300 bg-white text-xs focus:ring-1 focus:ring-forest-600 focus:outline-hidden"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[11px] font-medium text-soil-600 mb-1">
                          {t('drawer_customer_phone')}
                        </label>
                        <input
                          type="tel"
                          value={localPhone}
                          onChange={(e) => setLocalPhone(e.target.value)}
                          placeholder={t('drawer_customer_phone_placeholder')}
                          className="w-full px-3 py-2 rounded-lg border border-soil-300 bg-white text-xs focus:ring-1 focus:ring-forest-600 focus:outline-hidden"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-soil-600 mb-1">
                          {t('drawer_customer_city')}
                        </label>
                        <input
                          type="text"
                          value={localCity}
                          onChange={(e) => setLocalCity(e.target.value)}
                          placeholder={t('drawer_customer_city_placeholder')}
                          className="w-full px-3 py-2 rounded-lg border border-soil-300 bg-white text-xs focus:ring-1 focus:ring-forest-600 focus:outline-hidden"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-soil-600 mb-1">
                        {t('drawer_customer_address')}
                      </label>
                      <input
                        type="text"
                        value={localAddress}
                        onChange={(e) => setLocalAddress(e.target.value)}
                        placeholder={t('drawer_customer_address_placeholder')}
                        className="w-full px-3 py-2 rounded-lg border border-soil-300 bg-white text-xs focus:ring-1 focus:ring-forest-600 focus:outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-soil-600 mb-1">
                        {t('drawer_customer_notes')}
                      </label>
                      <textarea
                        rows={2}
                        value={localNotes}
                        onChange={(e) => setLocalNotes(e.target.value)}
                        placeholder={t('drawer_customer_notes_placeholder')}
                        className="w-full px-3 py-2 rounded-lg border border-soil-300 bg-white text-xs focus:ring-1 focus:ring-forest-600 focus:outline-hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Subtotal & Savings Breakdown */}
                <div className="p-3.5 rounded-xl bg-forest-50/80 border border-forest-200/80 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-soil-700">
                    <span>{language === 'en' ? 'Total Packs/Bags:' : 'ಒಟ್ಟು ಪ್ಯಾಕ್‌ಗಳು:'}</span>
                    <span className="font-bold">{totalItems}</span>
                  </div>

                  {totalSavings > 0 && (
                    <div className="flex items-center justify-between text-forest-700 font-medium">
                      <span>{t('drawer_savings')}:</span>
                      <span>₹{totalSavings.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between pt-1 border-t border-forest-200 font-bold text-soil-950 text-sm">
                    <span>{t('drawer_subtotal_estimate')}:</span>
                    <span className="text-base text-forest-900">
                      ₹{subtotal.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <p className="text-[10px] text-soil-500 leading-tight pt-1">
                    {t('drawer_disclaimer')}
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Drawer Sticky Footer with WhatsApp CTA */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 bg-soil-50 border-t border-soil-200 space-y-2.5">
              <button
                onClick={handleWhatsAppClick}
                className="w-full py-3 px-4 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5 text-forest-200" />
                <span>{t('drawer_btn_send_whatsapp')}</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-soil-500">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-forest-600" />
                <span>{language === 'en' ? 'No online payment required • Direct farmer communication' : 'ಯಾವುದೇ ಆನ್‌ಲೈನ್ ಪಾವತಿ ಇಲ್ಲ • ನೇರ ರೈತ-ವ್ಯಾಪಾರ ಸಂವಾದ'}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
