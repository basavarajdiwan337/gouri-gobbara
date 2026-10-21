'use client';

import React from 'react';
import { StarIcon, SparklesIcon, CheckIcon } from '@/components/icons';
import { useLanguage } from '@/context/LanguageContext';

export function TestimonialsSection() {
  const { language, t } = useLanguage();

  const reviews = [
    {
      name: language === 'en' ? 'Basavaraj Patil' : 'ಬಸವರಾಜ ಪಾಟೀಲ (Basavaraj Patil)',
      city: language === 'en' ? 'Belagavi / Dharwad' : 'ಬೆಳಗಾವಿ / ಧಾರವಾಡ (Belagavi / Dharwad)',
      rating: 5,
      date: language === 'en' ? 'Sugarcane Grower • October 2026' : 'ವಾಣಿಜ್ಯ ಕಬ್ಬು ಬೆಳೆಗಾರರು • ಅಕ್ಟೋಬರ್ 2026',
      title:
        language === 'en'
          ? 'Sugarcane stays lush with less water, noticeable yield increase'
          : 'ಕಡಿಮೆ ನೀರಿನಲ್ಲೂ ಕಬ್ಬು ಹಸಿರಾಗಿ ನಿಂತಿದೆ, ಇಳುವರಿ ವೃದ್ಧಿ',
      comment:
        language === 'en'
          ? 'We applied Gouri Gobbara to our sugarcane crop under the guidance of researcher Gourishankar Karoshi. Soil moisture retention has improved drastically and our water dependency dropped. Root systems have anchored deeper.'
          : 'ಕೃಷಿ ತಜ್ಞ ಗೌರಿಶಂಕರ ಕರೋಶಿ ಅವರ ಗೌರಿ ಗೊಬ್ಬರವನ್ನು ಕಬ್ಬಿನ ಬೆಳೆಗೆ ಬಳಸಿದೆವು. ಮಣ್ಣು ತೇವಾಂಶವನ್ನು ದೀರ್ಘಕಾಲ ಹಿಡಿದಿಟ್ಟುಕೊಂಡಿದ್ದು, ನೀರಿನ ಬಳಕೆ ಗಣನೀಯವಾಗಿ ಕಡಿಮೆಯಾಗಿದೆ. ಬೇರುಗಳು ಆಳವಾಗಿ ಇಳಿದು ಬೆಳೆ ಸದೃಢವಾಗಿದೆ.',
      verified: language === 'en' ? 'Verified Farmer' : 'ಪರಿಶೀಲಿಸಿದ ಬೆಳೆಗಾರರು',
      product: language === 'en' ? 'Gouri Gobbara (40 kg Sack)' : 'ಗೌರಿ ಗೊಬ್ಬರ (40 kg Sack)',
    },
    {
      name: language === 'en' ? 'Dr. Sunita Kulkarni' : 'ಡಾ. ಸುನಿತಾ ಕುಲಕರ್ಣಿ (Dr. Sunita Kulkarni)',
      city: language === 'en' ? 'Bengaluru, Karnataka' : 'ಬೆಂಗಳೂರು (Bengaluru, Karnataka)',
      rating: 5,
      date: language === 'en' ? 'Terrace Gardener • September 2026' : 'ಟೆರೇಸ್ ಗಾರ್ಡನ್ • ಸೆಪ್ಟೆಂಬರ್ 2026',
      title:
        language === 'en'
          ? 'Vibrant green foliage and natural bloom in terrace pots'
          : 'ಕುಂಡಗಳ ಗಿಡಗಳಲ್ಲಿ ಗಾಢ ಹಸಿರು ಮತ್ತು ನೈಸರ್ಗಿಕ ಹೊಳಪು',
      comment:
        language === 'en'
          ? 'Ordered the 5 kg Gouri Garden bag for my terrace and balcony pots. Within two weeks, our roses and hibiscus started producing abundant flowers with deep green leaves. Completely odorless and organic.'
          : 'ನನ್ನ ಬಾಲ್ಕನಿ ಮತ್ತು ತಾರಸಿ ತೋಟದ ಕುಂಡಗಳಿಗೆ ಗೌರಿ ಗಾರ್ಡನ್ 5 ಕೆಜಿ ಬ್ಯಾಗ್ ತರಿಸಿದೆ. 15 ದಿನಗಳಲ್ಲೇ ಎಲೆಗಳಲ್ಲಿ ದಟ್ಟ ಹಸಿರು ಹಾಗೂ ಗುಲಾಬಿಗಳಲ್ಲಿ ಸಮೃದ್ಧ ಹೂವುಗಳು ಬಂದಿವೆ. ದುರ್ವಾಸನೆ ರಹಿತ ಪರಿಸರಸ್ನೇಹಿ ಗೊಬ್ಬರ.',
      verified: language === 'en' ? 'Verified Home Gardener' : 'ಪರಿಶೀಲಿಸಿದ ತೋಟಗಾರರು',
      product: language === 'en' ? 'Gouri Garden (5 kg Bag)' : 'ಗೌರಿ ಗಾರ್ಡನ್ (5 kg Bag)',
    },
    {
      name: language === 'en' ? 'Mallikarjun Gouda' : 'ಮಲ್ಲಿಕಾರ್ಜುನ ಗೌಡ (Mallikarjun Gouda)',
      city: language === 'en' ? 'Bagalkot, Karnataka' : 'ಬಾಗಲಕೋಟೆ (Bagalkot, Karnataka)',
      rating: 5,
      date: language === 'en' ? 'Pomegranate Orchardist • August 2026' : 'ದಾಳಿಂಬೆ ತೋಟಗಾರಿಕೆ • ಆಗಸ್ಟ್ 2026',
      title:
        language === 'en'
          ? 'Halted root wilt and improved fruit weight & size'
          : 'ಬೇರು ಸೊರಗು ರೋಗ ತಡೆದು, ಹಣ್ಣಿನ ತೂಕ ಹೆಚ್ಚಿಸಿದೆ',
      comment:
        language === 'en'
          ? 'We applied Gouri Soil Sanjeevini to our pomegranate orchards. Soil-borne wilt and fungal root infections were effectively brought under control. A valuable biological contribution for sustainable farming.'
          : 'ದಾಳಿಂಬೆ ಮರಗಳಿಗೆ ಗೌರಿ ಮಣ್ಣು ಸಂಜೀವಿನಿ ಬಳಸಿದೆವು. ಮಣ್ಣಿನಿಂದ ಬರುತ್ತಿದ್ದ ಬೇರು ಕೊಳೆತ ಮತ್ತು ಶಿಲೀಂಧ್ರ ಬಾಧೆ ನಿಯಂತ್ರಣಕ್ಕೆ ಬಂದಿದೆ. ಮಣ್ಣಿನ ಜೈವಿಕ ಫಲವತ್ತತೆಗೆ ಇದು ಅತ್ಯುತ್ತಮ ಕೊಡುಗೆ.',
      verified: language === 'en' ? 'Verified Orchardist' : 'ಪರಿಶೀಲಿಸಿದ ಬೆಳೆಗಾರರು',
      product: language === 'en' ? 'Gouri Soil Sanjeevini (25 kg)' : 'ಗೌರಿ ಮಣ್ಣು ಸಂಜೀವಿನಿ (25 kg)',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-soil-100/70 text-soil-900 border-b border-soil-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-100 border border-forest-300 text-forest-900 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-forest-700" />
            <span>{t('testi_badge')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-soil-950">
            {t('testi_title_highlight')}
          </h2>
          <p className="text-sm sm:text-base text-soil-600 leading-relaxed">
            {t('testi_subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.name}
              className="p-6 rounded-2xl bg-white border border-soil-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-forest-500/40 transition-colors"
            >
              <div className="space-y-3">
                {/* Rating Stars & Badge */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 text-earth-500 fill-earth-500" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-forest-700 bg-forest-50 px-2.5 py-0.5 rounded-full border border-forest-200">
                    <CheckIcon className="w-3 h-3 text-forest-600" />
                    <span>{rev.verified}</span>
                  </span>
                </div>

                <h3 className="font-bold text-soil-950 text-base leading-snug">
                  &ldquo;{rev.title}&rdquo;
                </h3>

                <p className="text-xs text-soil-600 leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-3 border-t border-soil-100 space-y-1">
                <div className="text-xs font-bold text-soil-900">{rev.name}</div>
                <div className="text-[11px] text-soil-500">{rev.city}</div>
                <div className="text-[10px] text-forest-700 font-medium">{rev.product}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
