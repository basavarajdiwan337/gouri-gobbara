'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { STORE_CONTACT, CATEGORIES, getLocalizedCategory } from '@/data/products';
import {
  WhatsAppIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from '@/components/icons';
import { SizeGuideModal } from '@/components/SizeGuideModal';
import { useLanguage } from '@/context/LanguageContext';

export function Footer() {
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  return (
    <>
      <footer id="contact" className="bg-forest-950 text-white border-t-2 border-forest-800 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
            {/* Col 1 & 2: Brand Identity */}
            <div className="lg:col-span-2 space-y-5">
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-48 sm:w-56 flex items-center bg-white/10 rounded-xl p-2 border border-forest-800">
                  <Image
                    src="/images/gouri-gobbara-horizental.png"
                    alt="ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)"
                    width={240}
                    height={60}
                    className="max-h-full w-auto object-contain"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-forest-300 uppercase tracking-wider">
                  {t('footer_brand_tagline')}
                </p>
                <p className="text-xs sm:text-sm text-forest-100/90 leading-relaxed max-w-sm">
                  {t('footer_brand_desc')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-forest-900 border border-forest-700 text-forest-200 text-xs font-semibold hover:bg-forest-800 transition-all shadow-xs"
                >
                  <SparklesIcon className="w-3.5 h-3.5 text-forest-400" />
                  <span>{t('nav_about')}</span>
                </Link>

                <button
                  onClick={() => setIsGuideOpen(true)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900 border border-forest-700 text-forest-200 text-xs font-semibold hover:bg-forest-800 transition-all shadow-xs"
                >
                  <SparklesIcon className="w-3.5 h-3.5 text-forest-400" />
                  <span>{t('nav_dosage_guide')}</span>
                </button>

                {/* Footer Language Toggle */}
                <div className="inline-flex items-center p-0.5 rounded-full bg-forest-900 border border-forest-700 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setLanguage('kn')}
                    className={`px-3 py-1 rounded-full transition-all ${
                      language === 'kn' ? 'bg-forest-700 text-white font-bold' : 'text-forest-300 hover:text-white'
                    }`}
                  >
                    ಕನ್ನಡ
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-3 py-1 rounded-full transition-all ${
                      language === 'en' ? 'bg-forest-700 text-white font-bold' : 'text-forest-300 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>

            {/* Col 3: Product Categories */}
            <div className="space-y-3.5">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                {t('footer_categories')}
              </h4>
              <ul className="space-y-2.5 text-xs text-forest-200">
                {CATEGORIES.map((rawCat) => {
                  const cat = getLocalizedCategory(rawCat, language);
                  return (
                    <li key={cat.id}>
                      <Link
                        href="/#catalog"
                        className="hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <button
                    onClick={() => setIsGuideOpen(true)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {t('nav_dosage_guide')}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Quick Links */}
            <div className="space-y-3.5">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                {t('footer_quick_links')}
              </h4>
              <ul className="space-y-2.5 text-xs text-forest-200">
                <li>
                  <Link href="/about" className="hover:text-white text-forest-300 font-semibold transition-colors">
                    {t('nav_about')}
                  </Link>
                </li>
                <li>
                  <Link href="/#catalog" className="hover:text-white transition-colors">
                    {t('nav_products')}
                  </Link>
                </li>
                <li>
                  <Link href="/#research" className="hover:text-white transition-colors">
                    {t('nav_soil_science')}
                  </Link>
                </li>
                <li>
                  <Link href="/#how-to-order" className="hover:text-white transition-colors">
                    {language === 'en' ? 'How to Order' : 'ಆರ್ಡರ್ ಮಾಡುವ ವಿಧಾನ'}
                  </Link>
                </li>
                <li>
                  <button
                    onClick={() => setIsGuideOpen(true)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {language === 'en' ? 'Potting & Terrace Ratio' : 'ಕುಂಡ & ಟೆರೇಸ್ ಮಾರ್ಗದರ್ಶಿ'}
                  </button>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-white text-forest-400 transition-colors">
                    {t('nav_admin')}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 5: Contact & Hub */}
            <div className="space-y-3.5">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                {t('footer_contact_hub')}
              </h4>
              <ul className="space-y-3 text-xs text-forest-200">
                <li className="flex items-start gap-2.5">
                  <MapPinIcon className="w-4 h-4 text-forest-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {t('footer_hub_address')}
                  </span>
                </li>

                <li className="flex items-center gap-2.5">
                  <PhoneIcon className="w-4 h-4 text-forest-400 shrink-0" />
                  <a
                    href={`tel:${STORE_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {STORE_CONTACT.phone}
                  </a>
                </li>

                <li className="flex items-center gap-2.5">
                  <WhatsAppIcon className="w-4 h-4 text-forest-400 shrink-0" />
                  <a
                    href={`https://wa.me/${STORE_CONTACT.whatsappNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {t('nav_direct_enquiry')}
                  </a>
                </li>

                <li className="flex items-start gap-2.5">
                  <ClockIcon className="w-4 h-4 text-forest-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {t('footer_timing')}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Trust & Copyright Row */}
          <div className="pt-8 border-t border-forest-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-forest-300">
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-4 h-4 text-forest-400" />
              <span>{t('footer_disclaimer')}</span>
            </div>

            <p className="text-center sm:text-right">
              © {new Date().getFullYear()} <strong>Gouri Gobbara (ಗೌರಿ ಗೊಬ್ಬರ)</strong>. {STORE_CONTACT.founder} (Dharwad).
            </p>
          </div>
        </div>
      </footer>

      {/* Application Dosage Guide Modal */}
      <SizeGuideModal isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </>
  );
}
