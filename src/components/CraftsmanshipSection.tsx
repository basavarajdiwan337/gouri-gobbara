'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SparklesIcon, ShieldCheckIcon, AwardIcon, GemIcon } from '@/components/icons';
import { useLanguage } from '@/context/LanguageContext';

export function CraftsmanshipSection() {
  const { language, t } = useLanguage();

  const steps = [
    {
      number: '01',
      title: t('synergy_stage1_title'),
      subtitle: language === 'en' ? 'Indigenous Cow Dung' : 'ದೇಶಿ ಸಗಣಿ ಸಂಗ್ರಹ',
      description: t('synergy_stage1_desc'),
      icon: AwardIcon,
    },
    {
      number: '02',
      title: t('synergy_stage2_title'),
      subtitle: language === 'en' ? 'Thermal Aerobic Curing' : 'ಉಷ್ಣತಾ ಸಂಸ್ಕರಣೆ',
      description: t('synergy_stage2_desc'),
      icon: SparklesIcon,
    },
    {
      number: '03',
      title: t('synergy_stage3_title'),
      subtitle: language === 'en' ? 'Beneficial Inoculation' : 'ಸೂಕ್ಷ್ಮಾಣು ಸಂವರ್ಧನೆ',
      description: t('synergy_stage3_desc'),
      icon: ShieldCheckIcon,
    },
    {
      number: '04',
      title: t('synergy_stage4_title'),
      subtitle: language === 'en' ? 'Granulation & Packing' : 'ಗ್ರ್ಯಾನ್ಯುಲೇಷನ್ & ಪ್ಯಾಕಿಂಗ್',
      description: t('synergy_stage4_desc'),
      icon: GemIcon,
    },
  ];

  return (
    <section
      id="research"
      className="py-12 sm:py-16 bg-forest-950 text-white border-b border-forest-800 relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 bg-mandala-dark opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-forest-600/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900 border border-forest-700 text-forest-300 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-forest-400" />
            <span>{t('synergy_badge')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
            {t('synergy_title_prefix')}
            <span className="text-gold-gradient">{t('synergy_title_highlight')}</span>
          </h2>

          <p className="text-sm sm:text-base text-forest-200/90 leading-relaxed font-normal">
            {t('synergy_subtitle')}
          </p>
        </div>

        {/* 4 Process Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="p-6 rounded-2xl bg-forest-900/60 border border-forest-800 backdrop-blur-xs flex flex-col justify-between space-y-4 hover:border-forest-600/60 transition-colors shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-forest-400 font-mono">
                    {step.number}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-forest-800 text-forest-200 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-forest-400 uppercase tracking-wider block">
                    {step.subtitle}
                  </span>
                  <h3 className="text-base font-bold text-white leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-forest-200/80 leading-relaxed pt-1">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Supporting Research & Brand Information Card */}
        <div className="bg-forest-900/80 rounded-2xl border border-forest-700/60 p-6 sm:p-8 overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-forest-300">
                {language === 'en' ? 'Soil Organic Carbon & Moisture Conservation' : 'ಮಣ್ಣಿನ ಇಂಗಾಲ & ನೀರಿನ ಸಂರಕ್ಷಣೆ'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {t('synergy_footer_title')}
              </h3>
              <p className="text-xs sm:text-sm text-forest-200/90 leading-relaxed">
                {t('synergy_footer_desc')}
              </p>
              <div className="pt-2 flex flex-wrap gap-2 justify-center lg:justify-start">
                <span className="px-3 py-1 rounded-full bg-forest-800 text-forest-200 text-xs font-semibold">
                  🌱 {language === 'en' ? 'Enhances Organic Carbon' : 'ಮಣ್ಣಿನ ಸಾವಯವ ಇಂಗಾಲ ವೃದ್ಧಿ'}
                </span>
                <span className="px-3 py-1 rounded-full bg-forest-800 text-forest-200 text-xs font-semibold">
                  💧 {language === 'en' ? 'Saves Up to 35% Water' : '35% ವರೆಗೆ ನೀರಿನ ಉಳಿತಾಯ'}
                </span>
                <span className="px-3 py-1 rounded-full bg-forest-800 text-forest-200 text-xs font-semibold">
                  🛡️ {language === 'en' ? 'Suppresses Root Rot & Wilt' : 'ನೈಸರ್ಗಿಕ ಬೇರು ರೋಗ ಸಂರಕ್ಷಣೆ'}
                </span>
              </div>

              <div className="pt-2 flex justify-center lg:justify-start">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-forest-700 hover:bg-forest-600 text-white text-xs font-bold transition-all shadow-xs"
                >
                  <span>👤</span>
                  <span>
                    {language === 'en'
                      ? "Meet Our Founder: Gourishankar Karoshi →"
                      : "ನಮ್ಮ ಸಂಸ್ಥಾಪಕರ ಕಥೆ: ಗೌರಿಶಂಕರ್ ಕರೋಶಿ →"}
                  </span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm rounded-xl overflow-hidden border border-forest-600/40 bg-forest-950 p-2 shadow-lg">
                <Image
                  src="/images/gouri-gobbara-info.png"
                  alt="ಗೌರಿ ಗೊಬ್ಬರ ಮಾಹಿತಿ - Gouri Gobbara Agricultural Information"
                  width={400}
                  height={300}
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
