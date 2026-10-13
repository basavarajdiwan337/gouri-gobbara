'use client';

import React from 'react';
import { useOrder } from '@/context/OrderContext';
import { BagIcon, CheckIcon, CloseIcon } from '@/components/icons';

export function Toast() {
  const { toast, hideToast, openDrawer, totalItems } = useOrder();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full px-4 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className="bg-maroon-900 text-ivory-50 border-2 border-gold-400 rounded-xl p-4 shadow-2xl flex items-start gap-3.5 backdrop-blur-md">
        <div className="w-10 h-10 rounded-full bg-gold-400/20 border border-gold-400 flex items-center justify-center shrink-0 text-gold-300">
          <CheckIcon className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0">
          <h4 className="font-serif font-bold text-gold-300 text-base">{toast.title}</h4>
          <p className="text-xs text-ivory-100/90 mt-0.5 line-clamp-2">{toast.message}</p>

          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => {
                hideToast();
                openDrawer();
              }}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-maroon-950 flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <BagIcon className="w-3.5 h-3.5" />
              View Order List ({totalItems})
            </button>
            <button
              onClick={hideToast}
              className="text-xs text-ivory-200/70 hover:text-white px-2 py-1.5 transition-colors"
            >
              Continue Browsing
            </button>
          </div>
        </div>

        <button
          onClick={hideToast}
          aria-label="Close notification"
          className="text-ivory-200/60 hover:text-white transition-colors p-1"
        >
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
