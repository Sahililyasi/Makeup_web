'use client';

import React, { useEffect } from 'react';
import BookingForm from '@/components/BookingForm';
import { ShieldCheck, Info, Sparkles } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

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
            Fill out the consultation form below. Sarah will compile your custom beauty draft, estimate, and scheduling slot within 24 hours.
          </p>
          <div className="w-12 h-[1px] bg-rosegold/50 mt-4" />
        </div>

        {/* Informative Side Notes (Policy briefs) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-charcoal text-cream p-6 border border-cream/5 shadow-sm">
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
                On-site makeup across NYC, Hamptons, and Hudson Valley. Worldwide travel quoted on custom request.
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
