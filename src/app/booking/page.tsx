'use client';

import React, { useEffect } from 'react';
import BookingForm from '@/components/BookingForm';
import { ShieldCheck, Info, Sparkles } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { BRAND_CONFIG } from '@/config/branding';

export default function BookingPage() {
  const { updateBooking } = useBooking();

  // If redirected from packages list, pre-fill selected package
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const pkg = params.get('package');
      if (pkg) {
        updateBooking({ selectedPackage: pkg });
      }
    }
  }, [updateBooking]);

  return (
    <div className="py-24 md:py-32 bg-cream text-charcoal min-h-screen">
      <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col space-y-12">
        
        {/* Page Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-rosegold font-bold">Secure Your Date</span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide">Request Consultation</h1>
          <p className="text-xs md:text-sm text-muted-grey font-sans max-w-lg leading-relaxed font-light">
            Fill out the consultation form below. {BRAND_CONFIG.artistName.split(' ')[0]} will compile your custom beauty draft, estimate, and scheduling slot within 24 hours.
          </p>
          <div className="w-12 h-[1px] bg-rosegold/50 mt-4" />
        </div>

        {/* Informative Side Notes (Policy briefs) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-charcoal text-cream p-6 border border-cream/5 shadow-sm">
          <div className="flex gap-3">
            <ShieldCheck className="w-5 h-5 text-rosegold shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider">No Double Dipping</h4>
              <p className="text-[10px] text-cream/60 leading-relaxed font-sans font-light">
                Hospital-grade disinfected kits. Metal palette scraping. Sterile disposables used on every lash and lip.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-rosegold shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider">Retainer Policy</h4>
              <p className="text-[10px] text-cream/60 leading-relaxed font-sans font-light">
                Dates are held exclusively upon signing our digital contract and submitting a 30% non-refundable retainer.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <Sparkles className="w-5 h-5 text-rosegold shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider">Travel & Locations</h4>
              <p className="text-[10px] text-cream/60 leading-relaxed font-sans font-light">
                On-site makeup across Jamshedpur, Ranchi, and local regions. Worldwide travel quoted on custom request.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5 text-rosegold shrink-0 mt-0.5"
            >
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider">WhatsApp Channel</h4>
              <p className="text-[10px] text-cream/60 leading-relaxed font-sans font-light">
                {BRAND_CONFIG.whatsappUrl ? (
                  <a
                    href={BRAND_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-rosegold text-rosegold transition-colors underline decoration-rosegold decoration-1 underline-offset-4"
                  >
                    Join WhatsApp Channel
                  </a>
                ) : (
                  <span className="text-cream/50 italic">WhatsApp Channel – Coming Soon</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Multi-step Form Wizard */}
        <div className="pt-4">
          <BookingForm />
        </div>

      </div>
    </div>
  );
}
