'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { STORE_CONTACT } from '@/data/products';
import {
  SparklesIcon,
  ShieldCheckIcon,
  AwardIcon,
  PhoneIcon,
  WhatsAppIcon,
  ChevronRightIcon,
  LeafIcon,
  TreeIcon,
  CowIcon,
  GraduationCapIcon,
  WrenchIcon,
  BuildingIcon,
  QuoteIcon,
  BagIcon,
  MapPinIcon,
} from '@/components/icons';

export function AboutFounderClient() {
  const { language, t } = useLanguage();

  const consultationWhatsAppUrl = `https://wa.me/${STORE_CONTACT.whatsappNumber.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    language === 'en'
      ? 'Hello Gourishankar Karoshi, I visited your website and would like to enquire about your integrated farm, agricultural guidance, or Gouri Gobbara organic manure.'
      : 'ಹಲೋ ಗೌರಿಶಂಕರ್ ಕರೋಶಿ ಅವರೇ, ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ವೀಕ್ಷಿಸಿದ್ದೇನೆ. ನಿಮ್ಮ ಧಾರವಾಡದ ಸಂಯೋಜಿತ ಕೃಷಿಕ್ಷೇತ್ರ, ಸಾವಯವ ಕೃಷಿ ಸಲಹೆ ಹಾಗೂ ಗೌರಿ ಗೊಬ್ಬರದ ಬಗ್ಗೆ ಮಾತನಾಡಲು ಬಯಸುತ್ತೇನೆ.'
  )}`;

  const cropsList = [
    { name: language === 'en' ? 'Pomegranate' : 'ದಾಳಿಂಬೆ', icon: '🍎' },
    { name: language === 'en' ? 'Coconut' : 'ತೆಂಗು', icon: '🥥' },
    { name: language === 'en' ? 'Banana' : 'ಬಾಳೆ', icon: '🍌' },
    { name: language === 'en' ? 'Jackfruit' : 'ಹಲಸು', icon: '🍈' },
    { name: language === 'en' ? 'Lemon' : 'ನಿಂಬೆ', icon: '🍋' },
    { name: language === 'en' ? 'Guava' : 'ಸೀಬೆ', icon: '🍐' },
    { name: language === 'en' ? 'Mango' : 'ಮಾವು', icon: '🥭' },
    { name: language === 'en' ? 'Sapota' : 'ಚಿಕ್ಕು', icon: '🥔' },
    { name: language === 'en' ? 'Seasonal Veggies' : 'ಕಾಲೋಚಿತ ತರಕಾರಿಗಳು', icon: '🥬' },
  ];

  const forestryList = [
    { name: language === 'en' ? 'Teak Wood' : 'ತೇಗ (Teak)', desc: language === 'en' ? 'High timber value' : 'ಉತ್ತಮ ಮರಮುಟ್ಟು' },
    { name: language === 'en' ? 'Silver Oak' : 'ಸಿಲ್ವರ್ ಓಕ್', desc: language === 'en' ? 'Windbreak canopy' : 'ನೈಸರ್ಗಿಕ ಗಾಳಿ ತಡೆ' },
    { name: language === 'en' ? 'Neem' : 'ಬೇವು (Neem)', desc: language === 'en' ? 'Bio-pest repellent' : 'ಜೈವಿಕ ರೋಗ ನಿರೋಧಕ' },
    { name: language === 'en' ? 'Mahogany' : 'ಮಹಾಗನಿ', desc: language === 'en' ? 'Soil microclimate' : 'ಮೈಕ್ರೋ-ಕ್ಲೈಮೇಟ್ ರಕ್ಷಣೆ' },
  ];

  return (
    <div className="bg-soil-50 min-h-screen text-soil-900">
      {/* Breadcrumb Navigation */}
      <div className="bg-forest-950/95 text-forest-200 border-b border-forest-800 text-xs py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">
            {t('nav_home')}
          </Link>
          <ChevronRightIcon className="w-3.5 h-3.5 text-forest-500" />
          <span className="text-forest-100 font-semibold">{t('nav_about')}</span>
        </div>
      </div>

      {/* SECTION 1: HERO & FOUNDER'S JOURNEY */}
      <section className="relative overflow-hidden bg-forest-950 text-white border-b border-forest-800 py-12 sm:py-16 lg:py-20">
        <div className="absolute inset-0 bg-mandala-dark opacity-25 pointer-events-none" />
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-forest-600/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-earth-500/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Visual Portrait Asset */}
            <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-md">
                {/* Decorative border frame */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-forest-500/40 via-gold-gradient/30 to-forest-300/20 blur-sm -z-10" />

                <div className="relative rounded-2xl overflow-hidden bg-forest-900 border-2 border-forest-700/80 shadow-2xl group">
                  <div className="relative aspect-4/5 w-full bg-forest-950">
                    <Image
                      src="/images/goutishankar-photo.png"
                      alt="Gourishankar Karoshi - Founder, Gouri Gobbara & Agricultural Engineer"
                      fill
                      priority
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-103"
                      sizes="(max-width: 768px) 100vw, 480px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent opacity-80" />
                  </div>

                  {/* Overlay Badge Card */}
                  <div className="absolute bottom-0 inset-x-0 p-5 bg-forest-950/90 backdrop-blur-md border-t border-forest-700/60">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-forest-800 text-forest-200 flex items-center justify-center shrink-0 border border-forest-600">
                        <GraduationCapIcon className="w-6 h-6 text-forest-300" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white leading-tight">
                          Gourishankar Karoshi
                        </h3>
                        <p className="text-xs text-forest-300 font-medium">
                          M.S. Biological & Agricultural Engineering (NCSU, USA)
                        </p>
                        <p className="text-[11px] text-forest-400">
                          B.E. in Biotechnology • Dharwad, Karnataka
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sub-card: Verified Organic Farm Marker */}
                <div className="mt-4 p-3.5 rounded-xl bg-forest-900/80 border border-forest-700/60 flex items-center justify-between text-xs text-forest-200">
                  <div className="flex items-center gap-2">
                    <MapPinIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span>{t('about_cred_farm')}</span>
                  </div>
                  <span className="font-semibold text-white px-2 py-0.5 rounded-md bg-forest-800 text-[11px]">
                    {language === 'en' ? 'Managundi, Dharwad' : 'ಮನಗುಂಡಿ, ಧಾರವಾಡ'}
                  </span>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900/90 border border-forest-600/50 text-forest-200 text-xs font-semibold backdrop-blur-xs shadow-xs">
                <SparklesIcon className="w-3.5 h-3.5 text-forest-300" />
                <span>{t('about_hero_badge')}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  {t('about_hero_headline')}
                </h1>
                <p className="text-base sm:text-lg text-forest-300 font-medium leading-relaxed">
                  {t('about_hero_tagline')}
                </p>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-forest-100/90 leading-relaxed font-normal">
                <p className="p-4 rounded-xl bg-forest-900/50 border border-forest-800/80 text-justify sm:text-left">
                  {t('about_bio_p1')}
                </p>
                <p className="text-justify sm:text-left">
                  {t('about_bio_p2')}
                </p>
              </div>

              {/* Academic & Field Credentials Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
                <div className="p-3.5 rounded-xl bg-forest-900/80 border border-forest-700/50 space-y-1">
                  <div className="flex items-center gap-2 text-forest-300 text-xs font-semibold">
                    <GraduationCapIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span>{t('about_cred_ms')}</span>
                  </div>
                  <p className="text-[11px] text-forest-200 pl-6">
                    {t('about_cred_ms_sub')}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-forest-900/80 border border-forest-700/50 space-y-1">
                  <div className="flex items-center gap-2 text-forest-300 text-xs font-semibold">
                    <AwardIcon className="w-4 h-4 text-forest-400 shrink-0" />
                    <span>{t('about_cred_be')}</span>
                  </div>
                  <p className="text-[11px] text-forest-200 pl-6">
                    {t('about_cred_be_sub')}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                <a
                  href={consultationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-forest-600 hover:bg-forest-500 text-white font-bold text-sm shadow-md transition-all duration-200"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{t('about_cta_consult_whatsapp')}</span>
                </a>

                <Link
                  href="/#catalog"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-forest-900/90 hover:bg-forest-800 text-forest-200 border border-forest-700 text-sm font-semibold transition-all"
                >
                  <BagIcon className="w-4 h-4 text-forest-400" />
                  <span>{t('about_cta_explore_products')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE FARM ECOSYSTEM */}
      <section className="py-16 sm:py-20 bg-white border-b border-soil-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-100 border border-forest-200 text-forest-800 text-xs font-bold uppercase tracking-wider">
              <LeafIcon className="w-3.5 h-3.5 text-forest-600" />
              <span>{t('about_eco_badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-soil-900">
              {t('about_eco_headline')}
            </h2>
            <p className="text-sm sm:text-base text-soil-600 leading-relaxed">
              {t('about_eco_subtitle')}
            </p>
          </div>

          {/* 3-Column Ecosystem Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Column A: Premium Horticulture */}
            <div className="rounded-2xl bg-soil-50 border border-soil-200 p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-forest-500/50 hover:shadow-lg transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-forest-100 text-forest-700 flex items-center justify-center group-hover:bg-forest-600 group-hover:text-white transition-colors">
                    <LeafIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-forest-50 text-forest-700 border border-forest-200">
                    {t('about_eco_hort_badge')}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-soil-900">
                    {t('about_eco_hort_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_eco_hort_desc')}
                  </p>
                </div>
              </div>

              {/* Crop pills */}
              <div className="pt-2 border-t border-soil-200">
                <span className="text-[11px] font-bold text-soil-500 uppercase tracking-wider block mb-2">
                  {language === 'en' ? 'Crops in cultivation:' : 'ಬೆಳೆಯಲಾಗುವ ಬೆಳೆಗಳು:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {cropsList.map((crop, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-white border border-soil-200 text-soil-700 shadow-2xs"
                    >
                      <span>{crop.icon}</span>
                      <span>{crop.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Column B: Commercial Forestry */}
            <div className="rounded-2xl bg-soil-50 border border-soil-200 p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-forest-500/50 hover:shadow-lg transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-earth-100 text-earth-800 flex items-center justify-center group-hover:bg-earth-700 group-hover:text-white transition-colors">
                    <TreeIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-earth-50 text-earth-800 border border-earth-200">
                    {t('about_eco_forest_badge')}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-soil-900">
                    {t('about_eco_forest_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_eco_forest_desc')}
                  </p>
                </div>
              </div>

              {/* Forestry items */}
              <div className="pt-2 border-t border-soil-200 space-y-2">
                <span className="text-[11px] font-bold text-soil-500 uppercase tracking-wider block">
                  {language === 'en' ? 'Core Forestry Species:' : 'ಪ್ರಮುಖ ಅರಣ್ಯ ಮರಗಳು:'}
                </span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {forestryList.map((item, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-white border border-soil-200">
                      <p className="font-bold text-soil-800">🌲 {item.name}</p>
                      <p className="text-[10px] text-soil-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column C: Integrated Dairy */}
            <div className="rounded-2xl bg-soil-50 border border-soil-200 p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-forest-500/50 hover:shadow-lg transition-all group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center group-hover:bg-amber-700 group-hover:text-white transition-colors">
                    <CowIcon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    {t('about_eco_dairy_badge')}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-soil-900">
                    {t('about_eco_dairy_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_eco_dairy_desc')}
                  </p>
                </div>
              </div>

              {/* Bio-loop closed cycle */}
              <div className="pt-2 border-t border-soil-200 space-y-2">
                <span className="text-[11px] font-bold text-soil-500 uppercase tracking-wider block">
                  {language === 'en' ? 'Zero-Waste Biological Loop:' : 'ಶೂನ್ಯ-ತ್ಯಾಜ್ಯ ಜೈವಿಕ ಚಕ್ರ:'}
                </span>
                <div className="p-3 rounded-xl bg-forest-50/80 border border-forest-200 text-xs text-forest-900 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold">
                    <ShieldCheckIcon className="w-4 h-4 text-forest-700 shrink-0" />
                    <span>{language === 'en' ? 'Organic Green Grass & Fodder' : 'ನೈಸರ್ಗಿಕ ಹಸಿರು ಹುಲ್ಲು ಮತ್ತು ಮೇವು'}</span>
                  </div>
                  <p className="text-[11px] text-forest-700 pl-5">
                    {language === 'en'
                      ? 'Dung & urine converted directly into potent aerobic compost and vermicompost for fields.'
                      : 'ಸಗಣಿ ಮತ್ತು ಗೋಮೂತ್ರವನ್ನು ಸಂಸ್ಕರಿಸಿ ಉತ್ತಮ ಸಾರಜನಕ ಮತ್ತು ಸೂಕ್ಷ್ಮಾಣುಯುಕ್ತ ಗೊಬ್ಬರವಾಗಿ ಮಣ್ಣಿಗೆ ಮರಳಿಸಲಾಗುತ್ತದೆ.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INNOVATION & COMMERCIAL IMPACT */}
      <section className="py-16 sm:py-20 bg-soil-100/70 border-b border-soil-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-soil-200 border border-soil-300 text-soil-800 text-xs font-bold uppercase tracking-wider">
              <SparklesIcon className="w-3.5 h-3.5 text-forest-700" />
              <span>{t('about_innov_badge')}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-soil-900">
              {t('about_innov_headline')}
            </h2>
            <p className="text-sm sm:text-base text-soil-600 leading-relaxed">
              {t('about_innov_subtitle')}
            </p>
          </div>

          {/* 2-Column Split: Image / Brand Showcase Card on one side, Stacked Features on other */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Visual Asset showcasing Gouri Gobbara branding and packaging */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-forest-950 p-6 sm:p-8 text-white border border-forest-800 shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-forest-700/20 blur-2xl pointer-events-none" />

                <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-forest-900/90 border border-forest-700/80 p-4 flex items-center justify-center">
                  <Image
                    src="/images/gouri-gobbara-info.png"
                    alt="Gouri Gobbara Agricultural Scientific Specifications"
                    fill
                    className="object-contain p-2"
                    sizes="(max-width: 640px) 100vw, 420px"
                  />
                </div>

                <div className="space-y-3 text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-forest-800 text-forest-200 text-xs font-bold">
                    <span>® {language === 'en' ? 'Registered Agricultural Trademark' : 'ನೋಂದಾಯಿತ ಕೃಷಿ ಟ್ರೇಡ್‌ಮಾರ್ಕ್'}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Gouri Gobbara (ಗೌರಿ ಗೊಬ್ಬರ)
                  </h3>
                  <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                    {language === 'en'
                      ? 'Scientifically aerated, weed-free, and inoculated with 10⁸ CFU/g beneficial microorganisms to rebuild exhausted soils.'
                      : 'ವೈಜ್ಞಾನಿಕವಾಗಿ ಉಷ್ಣತಾ ಸಂಸ್ಕರಿಸಿದ, ಕಳೆ-ಮುಕ್ತ ಹಾಗೂ 10⁸ CFU/g ಜೀವಂತ ಸೂಕ್ಷ್ಮಾಣುಗಳನ್ನು ಹೊಂದಿರುವ ಪ್ರೀಮಿಯಂ ಸಾವಯವ ಗೊಬ್ಬರ.'}
                  </p>
                </div>

                <div className="pt-2 border-t border-forest-800/80 flex items-center justify-between text-xs text-forest-300">
                  <span>📍 Dharwad Innovation Hub</span>
                  <Link href="/#catalog" className="text-gold-gradient font-bold hover:underline">
                    {language === 'en' ? 'Browse Sacks →' : 'ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ →'}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: 4 Stacked Feature Highlights */}
            <div className="lg:col-span-7 space-y-4">
              {/* Feature 1: Smart Mechanisation */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-soil-200 shadow-xs flex items-start gap-4 hover:border-forest-400 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-forest-100 text-forest-700 flex items-center justify-center shrink-0">
                  <WrenchIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-soil-900">
                    1. {t('about_innov_mech_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_innov_mech_desc')}
                  </p>
                </div>
              </div>

              {/* Feature 2: Gouri Gobbara */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-soil-200 shadow-xs flex items-start gap-4 hover:border-forest-400 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-forest-100 text-forest-700 flex items-center justify-center shrink-0">
                  <SparklesIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-soil-900">
                    2. {t('about_innov_gouri_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_innov_gouri_desc')}
                  </p>
                </div>
              </div>

              {/* Feature 3: The Daisika Alliance */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-soil-200 shadow-xs flex items-start gap-4 hover:border-forest-400 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-earth-100 text-earth-800 flex items-center justify-center shrink-0">
                  <AwardIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-soil-900">
                    3. {t('about_innov_daisika_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_innov_daisika_desc')}
                  </p>
                </div>
              </div>

              {/* Feature 4: Urban Agriculture */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-soil-200 shadow-xs flex items-start gap-4 hover:border-forest-400 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <BuildingIcon className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base sm:text-lg font-bold text-soil-900">
                    4. {t('about_innov_urban_title')}
                  </h3>
                  <p className="text-xs sm:text-sm text-soil-600 leading-relaxed">
                    {t('about_innov_urban_desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ADVOCACY & MISSION STATEMENT */}
      <section className="py-16 sm:py-20 bg-forest-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-mandala-dark opacity-20 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-forest-600/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Featured Keynote Quote Box */}
          <div className="rounded-3xl bg-forest-900/90 border-2 border-forest-700/80 p-8 sm:p-12 shadow-2xl relative text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-forest-800 text-forest-300 flex items-center justify-center mx-auto border border-forest-600 shadow-inner">
              <QuoteIcon className="w-7 h-7 text-forest-300" />
            </div>

            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-relaxed tracking-wide italic">
              {t('about_quote_text')}
            </blockquote>

            <div className="pt-4 border-t border-forest-800/80 max-w-md mx-auto space-y-1">
              <cite className="not-italic text-lg sm:text-xl font-bold text-forest-200 block">
                — {t('about_quote_author')}
              </cite>
              <p className="text-xs sm:text-sm text-forest-400 font-medium">
                {t('about_quote_author_role')}
              </p>
            </div>
          </div>

          {/* Outro Advocacy Description */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-sm sm:text-base text-forest-100/90 leading-relaxed font-normal">
              {t('about_mission_p1')}
            </p>
          </div>

          {/* Connect & Consultation Card */}
          <div className="rounded-2xl bg-forest-900/70 border border-forest-700 p-6 sm:p-8 text-center space-y-6 max-w-3xl mx-auto shadow-lg">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                {t('about_cta_connect_title')}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 max-w-xl mx-auto">
                {t('about_cta_connect_subtitle')}
              </p>
            </div>

            {/* Direct Connect Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={consultationWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-forest-600 hover:bg-forest-500 text-white font-bold text-sm shadow-md transition-all duration-200"
              >
                <WhatsAppIcon className="w-4 h-4 text-forest-100" />
                <span>{t('about_cta_consult_whatsapp')}</span>
              </a>

              <a
                href={`tel:${STORE_CONTACT.phone.replace(/[^0-9+]/g, '')}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-forest-800 hover:bg-forest-700 text-forest-100 border border-forest-600 text-sm font-semibold transition-all"
              >
                <PhoneIcon className="w-4 h-4 text-forest-300" />
                <span>{STORE_CONTACT.phone}</span>
              </a>

              <Link
                href="/#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-soil-100 hover:bg-white text-soil-900 text-sm font-bold transition-all"
              >
                <BagIcon className="w-4 h-4 text-forest-800" />
                <span>{t('about_cta_explore_products')}</span>
              </Link>
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-center gap-4 text-xs text-forest-300">
              <span>📍 {STORE_CONTACT.location}</span>
              <span>•</span>
              <span>🕒 {STORE_CONTACT.operatingHours}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
