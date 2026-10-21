'use client';

import React from 'react';
import { useOrder } from '@/context/OrderContext';
import { useLanguage } from '@/context/LanguageContext';
import { WhatsAppIcon, BagIcon } from '@/components/icons';

export function WhatsAppOrderBanner() {
  const { totalItems, openDrawer, isHydrated, generateWhatsAppOrderUrl, isWhatsAppConfigured } = useOrder();
  const { language, t } = useLanguage();

  const handleWhatsAppAction = () => {
    if (!isWhatsAppConfigured) {
      alert(
        language === 'en'
          ? 'Gouri Gobbara WhatsApp ordering is being configured. Please call our phone number directly.'
          : 'ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara) WhatsApp ordering is being configured. Please contact our phone number directly.'
      );
      return;
    }
    const url = generateWhatsAppOrderUrl(undefined, language);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="how-to-order"
      className="py-12 sm:py-16 bg-forest-900 text-white border-b border-forest-800 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-mandala-dark opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-forest-950 rounded-2xl border border-forest-700 p-6 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-900 border border-forest-700 text-forest-300 text-xs font-semibold">
                <WhatsAppIcon className="w-4 h-4 text-forest-400" />
                <span>{t('banner_badge')}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {t('banner_title')}
              </h2>

              <p className="text-sm sm:text-base text-forest-200/90 leading-relaxed max-w-2xl">
                {t('banner_subtitle')}
              </p>

              {/* 3 Step Visual Flow */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs">
                <div className="p-4 rounded-xl bg-forest-900/80 border border-forest-800 flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-forest-600 text-white font-bold flex items-center justify-center shrink-0">
                    1
                  </span>
                  <div>
                    <strong className="block text-white font-bold text-sm">
                      {t('banner_step1_title')}
                    </strong>
                    <span className="text-forest-200/80 mt-0.5 block">
                      {t('banner_step1_desc')}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-forest-900/80 border border-forest-800 flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-forest-600 text-white font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <div>
                    <strong className="block text-white font-bold text-sm">
                      {t('banner_step2_title')}
                    </strong>
                    <span className="text-forest-200/80 mt-0.5 block">
                      {t('banner_step2_desc')}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-forest-900/80 border border-forest-800 flex items-start gap-3">
                  <span className="w-7 h-7 rounded-full bg-forest-600 text-white font-bold flex items-center justify-center shrink-0">
                    3
                  </span>
                  <div>
                    <strong className="block text-white font-bold text-sm">
                      {t('banner_step3_title')}
                    </strong>
                    <span className="text-forest-200/80 mt-0.5 block">
                      {t('banner_step3_desc')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Column */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center bg-forest-900/90 rounded-2xl border border-forest-800 p-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-forest-800 flex items-center justify-center text-forest-300">
                <BagIcon className="w-6 h-6" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider text-forest-300 font-semibold block">
                  {t('nav_quick_order')}
                </span>
                <p className="text-2xl font-bold text-white mt-1">
                  {isHydrated ? totalItems : 0} {totalItems === 1 ? (language === 'en' ? 'pack' : 'ಉತ್ಪನ್ನ') : (language === 'en' ? 'packs' : 'ಉತ್ಪನ್ನಗಳು')}
                </p>
                <p className="text-xs text-forest-300 mt-1">
                  {language === 'en' ? 'Inquire without upfront payment' : 'ಯಾವುದೇ ಪೂರ್ವಪಾವತಿ ಇಲ್ಲದೆ ಆರ್ಡರ್ ವಿಚಾರಿಸಿ'}
                </p>
              </div>

              <div className="w-full space-y-2 pt-2">
                <button
                  onClick={openDrawer}
                  className="w-full py-2.5 px-4 rounded-xl bg-forest-600 hover:bg-forest-500 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <BagIcon className="w-4 h-4" />
                  <span>{t('banner_btn_open_drawer')}</span>
                </button>

                <button
                  onClick={handleWhatsAppAction}
                  className="w-full py-2.5 px-4 rounded-xl bg-forest-800 hover:bg-forest-700 text-forest-100 font-semibold text-xs border border-forest-700 transition-colors flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="w-4 h-4 text-forest-300" />
                  <span>{t('banner_btn_direct_chat')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
