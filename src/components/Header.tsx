'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useOrder } from '@/context/OrderContext';
import { useLanguage } from '@/context/LanguageContext';
import {
  BagIcon,
  WhatsAppIcon,
  MenuIcon,
  CloseIcon,
  SparklesIcon,
  PhoneIcon,
} from '@/components/icons';
import { STORE_CONTACT } from '@/data/products';
import { SizeGuideModal } from '@/components/SizeGuideModal';

export function Header() {
  const pathname = usePathname();
  const { totalItems, openDrawer, isHydrated, generateWhatsAppOrderUrl, isWhatsAppConfigured } = useOrder();
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleDirectWhatsAppClick = () => {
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
    <>
      {/* Top Agricultural Announcement Bar */}
      <div className="bg-forest-950 text-forest-100 text-xs py-1.5 px-4 border-b border-forest-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <SparklesIcon className="w-3.5 h-3.5 text-forest-400 shrink-0" />
            <span className="tracking-wide">
              {language === 'en' ? (
                <>
                  <strong>From Farmer to Farmer:</strong> Less Water, Higher Yield • 100% Natural Organic Manure (Dharwad)
                </>
              ) : (
                <>
                  <strong>ರೈತನಿಂದ ರೈತನಿಗೆ:</strong> ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ • 100% ನೈಸರ್ಗಿಕ ಸಾವಯವ ಗೊಬ್ಬರ (ಧಾರವಾಡ)
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-[11px] text-forest-200">
            <a
              href={`tel:${STORE_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
              className="hover:text-white flex items-center gap-1 transition-colors"
            >
              <PhoneIcon className="w-3 h-3 text-forest-400" />
              <span>{STORE_CONTACT.phone}</span>
            </a>
            <span className="hidden md:inline">•</span>
            <button
              onClick={() => setIsGuideOpen(true)}
              className="hover:text-white underline decoration-forest-400/60 underline-offset-2 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>{t('nav_dosage_guide')}</span>
            </button>
            <span className="hidden md:inline">•</span>
            <Link
              href="/admin"
              className="text-forest-400 hover:text-forest-200 transition-colors"
              title="Admin Portal"
            >
              {t('nav_admin')}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-soil-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-4 xl:px-6 2xl:px-8">
          <div className="flex items-center justify-between h-17 sm:h-18 lg:h-19 gap-2 xl:gap-4">
            {/* Brand Logo - Horizontal Logo with Aspect Ratio Preserved */}
            <Link href="/" className="flex items-center shrink-0 group py-1">
              <div className="relative h-9 sm:h-9.5 lg:h-10 xl:h-11 w-auto flex items-center">
                <Image
                  src="/images/gouri-gobbara-horizental.png"
                  alt="ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)"
                  width={220}
                  height={55}
                  priority
                  className="h-8 sm:h-8.5 lg:h-9 xl:h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-2 xl:gap-3.5 2xl:gap-5 text-sm font-medium text-soil-800">
              <Link
                href="/about"
                className={`py-1.5 px-1.5 transition-colors whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm ${
                  pathname === '/about'
                    ? 'text-forest-800 font-bold border-b-2 border-forest-700'
                    : 'text-soil-700 hover:text-forest-700 font-medium'
                }`}
              >
                {t('nav_about')}
              </Link>
              <Link
                href="/#catalog"
                className="py-1.5 px-1.5 text-soil-700 hover:text-forest-700 transition-colors whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-medium"
              >
                {t('nav_products')}
              </Link>
              <Link
                href="/#categories"
                className="py-1.5 px-1.5 text-soil-700 hover:text-forest-700 transition-colors whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-medium"
              >
                {t('nav_categories')}
              </Link>
              <Link
                href="/#research"
                className="py-1.5 px-1.5 text-soil-700 hover:text-forest-700 transition-colors whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-medium"
              >
                {t('nav_soil_science')}
              </Link>
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                className="py-1.5 px-1.5 text-soil-700 hover:text-forest-700 transition-colors whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-medium cursor-pointer"
              >
                {t('nav_dosage_guide')}
              </button>
              <Link
                href="/#contact"
                className="py-1.5 px-1.5 text-soil-700 hover:text-forest-700 transition-colors whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-medium"
              >
                {t('nav_contact')}
              </Link>
            </nav>

            {/* Action Buttons: Language Switcher, WhatsApp & Order Drawer */}
            <div className="flex items-center gap-1.5 sm:gap-2 xl:gap-2.5 shrink-0">
              {/* Language Switcher Pill */}
              <div
                className="inline-flex items-center h-8 p-0.5 rounded-full bg-forest-50 border border-forest-200 text-xs font-semibold shadow-2xs shrink-0"
                role="group"
                aria-label="Language Selector"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('kn')}
                  className={`h-full px-2 sm:px-2.5 rounded-full transition-all text-xs whitespace-nowrap cursor-pointer ${
                    language === 'kn'
                      ? 'bg-forest-700 text-white shadow-2xs font-bold'
                      : 'text-soil-700 hover:text-forest-800 font-medium'
                  }`}
                  title="ಕನ್ನಡದಲ್ಲಿ ವೀಕ್ಷಿಸಿ"
                >
                  ಕನ್ನಡ
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`h-full px-2 sm:px-2.5 rounded-full transition-all text-xs whitespace-nowrap cursor-pointer ${
                    language === 'en'
                      ? 'bg-forest-700 text-white shadow-2xs font-bold'
                      : 'text-soil-700 hover:text-forest-800 font-medium'
                  }`}
                  title="View in English"
                >
                  English
                </button>
              </div>

              {/* Direct WhatsApp Ordering Action */}
              <button
                type="button"
                onClick={handleDirectWhatsAppClick}
                className="hidden sm:inline-flex items-center justify-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full bg-forest-700 hover:bg-forest-800 text-white text-xs font-semibold shadow-2xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
                title="Send inquiry on WhatsApp"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-forest-100 shrink-0" />
                <span className="hidden xl:inline 2xl:hidden">{t('nav_direct_enquiry')}</span>
                <span className="hidden 2xl:inline">{t('nav_direct_enquiry_full')}</span>
                <span className="inline xl:hidden">{language === 'en' ? 'WhatsApp' : 'ವಾಟ್ಸಾಪ್'}</span>
              </button>

              {/* Order Bag / Drawer Toggle Button */}
              <button
                type="button"
                onClick={openDrawer}
                aria-label="View Order List"
                className="relative inline-flex items-center justify-center gap-1.5 h-8 px-2.5 sm:px-3 rounded-full bg-forest-50 hover:bg-forest-100 border border-forest-200 text-forest-900 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BagIcon className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                <span className="hidden sm:inline 2xl:hidden">{t('nav_quick_order')}</span>
                <span className="hidden 2xl:inline">{t('nav_quick_order_full')}</span>
                {isHydrated && totalItems > 0 && (
                  <span className="inline-flex items-center justify-center min-w-4.5 h-4.5 px-1 text-[10px] font-bold rounded-full bg-forest-700 text-white shadow-2xs">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Hamburger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
                className="lg:hidden p-2 rounded-xl text-soil-700 hover:bg-soil-100 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <CloseIcon className="w-6 h-6" />
                ) : (
                  <MenuIcon className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-soil-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-200">
            {/* Mobile Language Switcher Row */}
            <div className="flex items-center justify-between px-3 py-2 bg-forest-50/70 border border-forest-100 rounded-xl">
              <span className="text-xs font-bold text-forest-900">{t('nav_language')}:</span>
              <div className="inline-flex p-0.5 rounded-lg bg-soil-200/60 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLanguage('kn')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    language === 'kn' ? 'bg-forest-700 text-white shadow-xs font-bold' : 'text-soil-700'
                  }`}
                >
                  ಕನ್ನಡ
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-md transition-all ${
                    language === 'en' ? 'bg-forest-700 text-white shadow-xs font-bold' : 'text-soil-700'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <Link
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-forest-900 bg-forest-50/60 hover:bg-forest-100"
            >
              {t('nav_about')}
            </Link>
            <Link
              href="/#catalog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-soil-800 hover:bg-forest-50 hover:text-forest-800"
            >
              {t('nav_products')}
            </Link>
            <Link
              href="/#categories"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-soil-800 hover:bg-forest-50 hover:text-forest-800"
            >
              {t('nav_categories')}
            </Link>
            <Link
              href="/#research"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-soil-800 hover:bg-forest-50 hover:text-forest-800"
            >
              {t('nav_soil_science')}
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsGuideOpen(true);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-soil-800 hover:bg-forest-50 hover:text-forest-800"
            >
              {t('nav_dosage_guide')}
            </button>
            <Link
              href="/#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-soil-800 hover:bg-forest-50 hover:text-forest-800"
            >
              {t('nav_contact')}
            </Link>
            <Link
              href="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-forest-700 bg-forest-50"
            >
              {t('nav_admin')}
            </Link>

            <div className="pt-2">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleDirectWhatsAppClick();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-forest-700 text-white font-semibold text-sm shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{t('nav_direct_enquiry')}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Application & Dosage Guide Modal */}
      <SizeGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </>
  );
}
