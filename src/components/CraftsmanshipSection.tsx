import React from 'react';
import { SparklesIcon, ShieldCheckIcon, AwardIcon, GemIcon } from '@/components/icons';

export function CraftsmanshipSection() {
  const steps = [
    {
      number: '01',
      title: 'Thread & Palette Selection',
      subtitle: 'Festive Color Styling',
      description:
        'Shruti hand-selects fine silk threads in radiant festive hues—pairing rich pinks, emerald greens, haldi yellows, and royal blues with contrasting base designs.',
      icon: AwardIcon,
    },
    {
      number: '02',
      title: 'Seamless Hand-Wrapping',
      subtitle: 'Gentle & Smooth Wrist Feel',
      description:
        'Lustrous silk threads are meticulously wound by hand around the bangle core, ensuring a tight, silky-smooth finish that feels lightweight and comfortable on the skin.',
      icon: SparklesIcon,
    },
    {
      number: '03',
      title: 'Kundan & Mirror Detailing',
      subtitle: 'Artisanal Embellishment',
      description:
        'Each sparkling kundan stone, floral petal cluster, and cut mirror is placed individually by hand with delicate precision to create stunning festive glimmer.',
      icon: GemIcon,
    },
    {
      number: '04',
      title: 'Custom Sizing & Care Check',
      subtitle: 'Personalized Indian Sizes',
      description:
        'Every bangle set is verified for exact wrist calibration (2.2 to 2.10), inspected for flawless finishing, and carefully placed in protective packaging.',
      icon: ShieldCheckIcon,
    },
  ];

  return (
    <section
      id="craftsmanship"
      style={{ backgroundColor: '#28050a', color: '#faf8f5' }}
      className="py-10 sm:py-14 bg-maroon-950 text-ivory-50 border-b-2 border-gold-400 relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 bg-mandala-dark opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maroon-900 border border-gold-400/40 text-gold-300 text-xs font-bold uppercase tracking-wider">
            <SparklesIcon className="w-3.5 h-3.5 text-gold-400" />
            <span>Handmade by Shruti</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gold-gradient">
            How Each Bangle is Designed by Hand
          </h2>

          <p className="text-sm sm:text-base text-ivory-100/90 leading-relaxed font-normal">
            No factories or automated mass stamping. Each bangle is designed, wrapped, and detailed by hand by Shruti with patience and personal care.
          </p>
        </div>

        {/* 4-Step Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="bg-maroon-900/80 border border-gold-400/30 rounded-2xl p-6 relative flex flex-col justify-between backdrop-blur-sm hover:border-gold-400 hover:-translate-y-1 transition-all group"
              >
                <div>
                  {/* Top Bar with Number and Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-3xl font-extrabold text-gold-400/80 group-hover:text-gold-300 transition-colors">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-gold-400/15 border border-gold-400/40 flex items-center justify-center text-gold-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <span className="text-[11px] font-semibold text-emerald-400 tracking-wider uppercase block mb-1">
                    {step.subtitle}
                  </span>

                  <h3 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold-200 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-ivory-200/80 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Handmade Quote */}
        <div className="p-8 rounded-3xl bg-maroon-900 border-2 border-gold-400 text-center max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="space-y-3">
            <h4 className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">
              &quot;Handmade bangles crafted with patience and love to make your celebrations feel truly special.&quot;
            </h4>
            <p className="text-xs sm:text-sm text-ivory-200/90 max-w-xl mx-auto">
              Comfortable, lightweight, and custom-made to your favorite colors and wrist size.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
