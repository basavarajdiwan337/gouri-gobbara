'use client';

import React, { useEffect } from 'react';
import { BANGLE_SIZE_GUIDE } from '@/data/products';
import { CloseIcon, RulerIcon } from '@/components/icons';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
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
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-ivory-50 border-2 border-gold-400 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl text-ivory-900 overflow-hidden animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Top Header */}
        <div className="shrink-0 bg-ivory-50 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-ivory-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-maroon-800 text-gold-300 flex items-center justify-center shadow-sm shrink-0">
              <RulerIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-maroon-900 leading-tight">
                Indian Bangle Size Chart & Guide
              </h3>
              <p className="text-[11px] sm:text-xs text-ivory-700">
                Standard Indian wrist sizing for comfortable handmade bangle fit
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1.5 sm:p-2 text-ivory-700 hover:text-maroon-900 hover:bg-ivory-200 rounded-full transition-colors shrink-0"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Content Body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-5">
          {/* Size Chart Table */}
          <div className="overflow-x-auto rounded-xl border border-gold-300/80 shadow-sm">
            <table className="w-full text-left text-xs sm:text-sm border-collapse bg-white">
              <thead>
                <tr className="bg-maroon-900 text-gold-300">
                  <th className="p-2.5 sm:p-3 font-semibold">Indian Size</th>
                  <th className="p-2.5 sm:p-3 font-semibold">Diameter (Inches)</th>
                  <th className="p-2.5 sm:p-3 font-semibold">Diameter (mm)</th>
                  <th className="p-2.5 sm:p-3 font-semibold">Circumference</th>
                  <th className="p-2.5 sm:p-3 font-semibold">Fit Recommendation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {BANGLE_SIZE_GUIDE.map((row, idx) => (
                  <tr
                    key={row.indianSize}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-ivory-50 hover:bg-gold-50/50'}
                  >
                    <td className="p-2.5 sm:p-3 font-bold text-maroon-900 whitespace-nowrap">
                      {row.indianSize}
                    </td>
                    <td className="p-2.5 sm:p-3 text-ivory-900 whitespace-nowrap">
                      {row.diameterInches}
                    </td>
                    <td className="p-2.5 sm:p-3 text-ivory-900 whitespace-nowrap">
                      {row.diameterMm}
                    </td>
                    <td className="p-2.5 sm:p-3 text-ivory-900 whitespace-nowrap">
                      {row.circumferenceInches} ({row.circumferenceMm})
                    </td>
                    <td className="p-2.5 sm:p-3 text-emerald-800 font-medium whitespace-nowrap">
                      {row.handFit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 2 Step Measurement Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-gold-200 shadow-sm">
              <h4 className="font-serif font-bold text-maroon-900 text-xs sm:text-sm flex items-center gap-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-gold-400 text-maroon-950 font-sans text-xs flex items-center justify-center font-bold shrink-0">
                  1
                </span>
                Measure An Existing Bangle
              </h4>
              <p className="text-ivory-700 leading-relaxed text-xs">
                Take a bangle that fits comfortably. Measure the <strong>inner diameter</strong> in a straight line from inside edge to inside edge with a ruler in inches or millimeters. Match with the table above.
              </p>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-gold-200 shadow-sm">
              <h4 className="font-serif font-bold text-maroon-900 text-xs sm:text-sm flex items-center gap-2 mb-1.5">
                <span className="w-5 h-5 rounded-full bg-gold-400 text-maroon-950 font-sans text-xs flex items-center justify-center font-bold shrink-0">
                  2
                </span>
                Measure Your Hand (Knuckles)
              </h4>
              <p className="text-ivory-700 leading-relaxed text-xs">
                Bring your thumb and little finger together as if sliding on a bangle. Wrap a strip of paper around the <strong>widest part of your hand</strong> (across knuckles). Mark and measure with a ruler to find your circumference.
              </p>
            </div>
          </div>
        </div>

        {/* Pinned Bottom Footer */}
        <div className="shrink-0 px-4 sm:px-6 py-3 border-t border-ivory-200 bg-ivory-100/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="flex items-center gap-1.5 text-maroon-800 font-medium text-center sm:text-left">
            💡 <span>Tip: Most Indian women comfortably wear <strong>Size 2.4</strong> or <strong>2.6</strong>.</span>
          </p>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-maroon-800 text-gold-200 hover:bg-maroon-900 font-semibold text-xs sm:text-sm transition-colors shadow-sm"
          >
            Got It, Close
          </button>
        </div>
      </div>
    </div>
  );
}
