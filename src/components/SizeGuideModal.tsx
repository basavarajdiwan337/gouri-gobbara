'use client';

import React, { useEffect } from 'react';
import { APPLICATION_GUIDE } from '@/data/products';
import { CloseIcon, ShieldCheckIcon, SparklesIcon } from '@/components/icons';
import { useLanguage } from '@/context/LanguageContext';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const { language, t } = useLanguage();

  // Lock body scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white border border-forest-600/30 rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl text-soil-900 overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Top Header */}
        <div className="shrink-0 bg-forest-950 text-white px-5 sm:px-6 py-4 flex items-center justify-between gap-3 border-b border-forest-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-forest-800 text-forest-200 flex items-center justify-center shadow-xs shrink-0">
              <SparklesIcon className="w-5 h-5 text-forest-300" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold leading-tight text-white">
                {t('guide_modal_title')}
              </h3>
              <p className="text-xs text-forest-300">
                {t('guide_modal_subtitle')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Guide"
            className="p-2 rounded-xl text-forest-300 hover:text-white hover:bg-forest-800 transition-colors"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 text-sm">
          {/* Key Principle Banner */}
          <div className="p-4 rounded-xl bg-forest-50 border border-forest-200 text-forest-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <strong className="block text-forest-900 font-bold text-sm">
                {language === 'en' ? 'Less Water, Higher Yield' : 'ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ (Less Water, Higher Yield)'}
              </strong>
              <p className="text-xs text-forest-800 mt-0.5 leading-relaxed">
                {language === 'en'
                  ? 'Gouri Gobbara enhances living microbial biomass and soil organic carbon, locking moisture around active root zones for prolonged drought tolerance.'
                  : 'ಗೌರಿ ಗೊಬ್ಬರವು ಮಣ್ಣಿನ ಸೂಕ್ಷ್ಮಜೀವಿ ಸಾಂದ್ರತೆ ಹಾಗೂ ಸಾವಯವ ಇಂಗಾಲವನ್ನು ವೃದ್ಧಿಸಿ, ತೇವಾಂಶವನ್ನು ಬೇರುಗಳ ಬಳಿ ದೀರ್ಘಕಾಲ ಹಿಡಿದಿಡುತ್ತದೆ.'}
              </p>
            </div>
            <span className="shrink-0 text-xs px-3 py-1 rounded-full bg-forest-700 text-white font-semibold">
              {language === 'en' ? '100% Organic' : '100% ಸಾವಯವ'}
            </span>
          </div>

          {/* Dosage Table */}
          <div className="border border-soil-200 rounded-xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-soil-100 text-soil-800 font-semibold border-b border-soil-200">
                  <tr>
                    <th className="p-3 sm:p-3.5">{t('guide_col_crop')}</th>
                    <th className="p-3 sm:p-3.5">{t('guide_col_dosage')}</th>
                    <th className="p-3 sm:p-3.5">{t('guide_col_method')}</th>
                    <th className="p-3 sm:p-3.5">{t('guide_col_benefit')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-soil-200">
                  {APPLICATION_GUIDE.map((row) => {
                    const cropName = language === 'en' ? (row.cropOrPlantTypeEn || row.cropOrPlantType) : row.cropOrPlantType;
                    const dosage = language === 'en' ? (row.recommendedDosageEn || row.recommendedDosage) : row.recommendedDosage;
                    const method = language === 'en' ? (row.applicationMethodEn || row.applicationMethod) : row.applicationMethod;
                    const timing = language === 'en' ? (row.timingEn || row.timing) : row.timing;
                    const benefit = language === 'en' ? (row.benefitEn || row.benefit) : row.benefit;

                    return (
                      <tr key={row.cropOrPlantType} className="hover:bg-forest-50/50 transition-colors">
                        <td className="p-3 sm:p-3.5 font-bold text-forest-950">
                          {cropName}
                        </td>
                        <td className="p-3 sm:p-3.5 text-forest-800 font-semibold">
                          {dosage}
                        </td>
                        <td className="p-3 sm:p-3.5 text-soil-700">
                          <div>{method}</div>
                          <span className="inline-block mt-1 text-[11px] text-soil-500 font-medium">
                            {language === 'en' ? 'Timing:' : 'ಸಮಯ:'} {timing}
                          </span>
                        </td>
                        <td className="p-3 sm:p-3.5 text-soil-700">
                          {benefit}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Urban Garden Potting Formula */}
          <div className="p-4 rounded-xl bg-soil-50 border border-soil-200 space-y-1.5">
            <h4 className="font-bold text-soil-900 text-xs sm:text-sm">
              🪴 {t('guide_pot_formula_title')}
            </h4>
            <p className="text-xs text-soil-600 leading-relaxed">
              {t('guide_pot_formula_desc')}
            </p>
          </div>

          {/* Urban Garden 6 Benefits Highlight Table */}
          <div className="space-y-3">
            <h4 className="font-bold text-forest-900 text-sm flex items-center gap-2">
              <ShieldCheckIcon className="w-4 h-4 text-forest-600" />
              <span>{t('guide_benefits_title')}</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-2.5 rounded-lg bg-soil-50 border border-soil-200">
                <strong className="text-forest-800 block font-bold">
                  {language === 'en' ? '1. Growth' : '1. ಬೆಳವಣಿಗೆ (Growth)'}
                </strong>
                <span className="text-soil-600">
                  {language === 'en' ? 'Vigorous vegetative growth and branch spread' : 'ಸ್ಥಿರ ಸಮೃದ್ಧ ಚಿಗುರು ಹಾಗೂ ಕಾಂಡದ ವಿಸ್ತರಣೆ'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-soil-50 border border-soil-200">
                <strong className="text-forest-800 block font-bold">
                  {language === 'en' ? '2. Strength' : '2. ಬಲ (Strength)'}
                </strong>
                <span className="text-soil-600">
                  {language === 'en' ? 'Thick stems and deep root anchorage' : 'ದಪ್ಪನೆಯ ಕಾಂಡ ಮತ್ತು ಗಟ್ಟಿಯಾದ ಬೇರುಗಳು'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-soil-50 border border-soil-200">
                <strong className="text-forest-800 block font-bold">
                  {language === 'en' ? '3. Health' : '3. ಆರೋಗ್ಯ (Health)'}
                </strong>
                <span className="text-soil-600">
                  {language === 'en' ? 'Bio-resistance against root fungal wilt' : 'ಕೀಟ ಹಾಗೂ ಮಣ್ಣಿನ ಶಿಲೀಂಧ್ರ ರೋಗಗಳ ವಿರುದ್ಧ ಪ್ರತಿರೋಧ'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-soil-50 border border-soil-200">
                <strong className="text-forest-800 block font-bold">
                  {language === 'en' ? '4. Greenery' : '4. ಹಸಿರು (Green)'}
                </strong>
                <span className="text-soil-600">
                  {language === 'en' ? 'Enhanced chlorophyll for vibrant dark green leaves' : 'ಕ್ಲೋರೊಫಿಲ್ ವೃದ್ಧಿಸಿ ಎಲೆಗಳಲ್ಲಿ ಗಾಢ ಹಸಿರು ಬಣ್ಣ'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-soil-50 border border-soil-200">
                <strong className="text-forest-800 block font-bold">
                  {language === 'en' ? '5. Radiance' : '5. ಹೊಳಪು (Shine)'}
                </strong>
                <span className="text-soil-600">
                  {language === 'en' ? 'Natural sheen and texture on foliage and petals' : 'ಎಲೆಗಳು ಮತ್ತು ಹೂವುಗಳಿಗೆ ನೈಸರ್ಗಿಕ ಕಾಂತಿ'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-soil-50 border border-soil-200">
                <strong className="text-forest-800 block font-bold">
                  {language === 'en' ? '6. Freshness' : '6. ತಾಜಾತನ (Fresh)'}
                </strong>
                <span className="text-soil-600">
                  {language === 'en' ? 'Keeps plants hydrated longer between waterings' : 'ನೀರಾವರಿ ನಡುವೆ ಗಿಡಗಳನ್ನು ದೀರ್ಘಕಾಲ ತಾಜಾವಾಗಿಡುವುದು'}
                </span>
              </div>
            </div>
          </div>

          {/* Storage note */}
          <div className="p-3.5 rounded-xl bg-soil-100 text-soil-700 text-xs flex items-center justify-between">
            <span>
              <strong>{language === 'en' ? 'Storage:' : 'ಸಂಗ್ರಹಣೆ:'}</strong>{' '}
              {language === 'en' ? 'Store in a dry, ventilated, shaded area.' : 'ನೆರಳಿನಲ್ಲಿ, ಒಣ ಹಾಗೂ ಗಾಳಿಯಾಡುವ ಜಾಗದಲ್ಲಿ ಇರಿಸಿ.'}
            </span>
            <span className="text-soil-500 font-semibold">
              {language === 'en' ? 'Shelf Life: 1 Year' : 'ಶೆಲ್ಫ್ ಲೈಫ್: 1 ವರ್ಷ'}
            </span>
          </div>
        </div>

        {/* Modal Bottom Footer */}
        <div className="p-4 bg-soil-50 border-t border-soil-200 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-semibold text-xs transition-colors shadow-xs"
          >
            {t('guide_close')}
          </button>
        </div>
      </div>
    </div>
  );
}
