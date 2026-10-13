import React from 'react';
import { StarIcon, SparklesIcon, CheckIcon } from '@/components/icons';

export function TestimonialsSection() {
  const reviews = [
    {
      name: 'Ananya Deshmukh',
      city: 'Pune, Maharashtra',
      rating: 5,
      date: 'Wedding Order • October 2026',
      title: 'Neat Kundan Work & Gorgeous Festive Look',
      comment:
        'I ordered the Padmavati Antique Lotus Kundan bangles from Shruti for a family wedding. The WhatsApp ordering experience was so easy—Shruti helped me confirm my 2.4 wrist size and dispatched it promptly. The finish is stunning!',
      verified: 'Verified Order',
      product: 'Padmavati Antique Lotus Kundan Bangle Set',
    },
    {
      name: 'Divya Sharma',
      city: 'Bengaluru, Karnataka',
      rating: 5,
      date: 'Festive Order • September 2026',
      title: 'Silk Thread Wrapping is Silky Smooth & Lightweight',
      comment:
        'The Gulabi Blossom pink silk thread bangles look even prettier in real life! The mirrors reflect light beautifully and the silk thread is so gentle on the skin with zero scratching. Highly recommend Shruti’s handwork.',
      verified: 'Verified Order',
      product: 'Gulabi Blossom Silk Thread & Mirror Bangle Set',
    },
    {
      name: 'Meera Patel',
      city: 'Ahmedabad, Gujarat',
      rating: 5,
      date: 'Festive Stack • August 2026',
      title: 'Vibrant Colors That Match All My Ethnic Sarees',
      comment:
        'I received the 12-piece Navrang rainbow silk stack. Each bangle is neatly wound and the kundan creepers look delicate and festive. Such beautiful handwork by Shruti!',
      verified: 'Verified Order',
      product: 'Navrang Rainbow Festive Silk Thread Kundan Bangle Stack',
    },
  ];

  return (
    <section className="py-10 sm:py-14 bg-ivory-100/60 text-ivory-900 border-b border-gold-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-200/60 border border-gold-400 text-maroon-900 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-gold-700" />
            <span>Customer Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-maroon-950">
            Loved for Handcrafted Detail & Fit
          </h2>
          <p className="text-sm text-ivory-800">
            Delightful handmade bangle designs crafted with care by Shruti for celebrations and weddings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.name}
              className="bg-white rounded-2xl p-6 border border-gold-200/90 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-gold-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckIcon className="w-3 h-3 text-emerald-600" />
                    {rev.verified}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-base text-maroon-950 leading-snug">
                  &quot;{rev.title}&quot;
                </h3>

                <p className="text-xs sm:text-sm text-ivory-800 leading-relaxed">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-3 border-t border-ivory-100 text-xs">
                <div className="font-bold text-maroon-900">{rev.name}</div>
                <div className="text-ivory-700 text-[11px]">{rev.city} • {rev.date}</div>
                <div className="text-[11px] text-gold-700 font-medium mt-1 truncate">
                  Ordered: {rev.product}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
