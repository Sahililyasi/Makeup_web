'use client';

import React, { useState } from 'react';
import servicesData from '@/data/services.json';
import faqsData from '@/data/faqs.json';
import Link from 'next/link';
import { Check, ChevronDown, Sparkles } from 'lucide-react';

export default function ServicesPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="py-24 md:py-32 bg-cream text-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col space-y-24">
        
        {/* Page Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-rosegold font-bold">The Menu</span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide">Services & Packages</h1>
          <p className="text-xs md:text-sm text-muted-grey font-sans max-w-lg leading-relaxed font-light">
            Bespoke artistry collections designed for camera-ready perfection. We prioritize high-definition premium skincare prep in every package.
          </p>
          <div className="w-12 h-[1px] bg-rosegold/50 mt-4" />
        </div>

        {/* 1. Pricing Packages Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {servicesData.packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-cream border p-8 flex flex-col justify-between relative shadow-sm transition-all duration-300 hover:shadow-md ${
                pkg.popular ? 'border-rosegold ring-1 ring-rosegold/30' : 'border-charcoal/10'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-rosegold text-charcoal px-3 py-1 text-[9px] tracking-widest uppercase font-bold flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Requested</span>
                </div>
              )}

              {/* Title & Price */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl text-charcoal">{pkg.name}</h3>
                  <p className="text-[10px] text-muted-grey uppercase tracking-wider">{pkg.tagline}</p>
                </div>
                <div className="flex items-baseline gap-2 border-b border-charcoal/5 pb-4">
                  <span className="font-serif text-4xl font-bold text-rosegold">{pkg.price}</span>
                  <span className="text-xs text-muted-grey">/ {pkg.duration}</span>
                </div>

                {/* Inclusions List */}
                <ul className="space-y-3 pt-4">
                  {pkg.inclusions.map((inc, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-muted-grey leading-tight">
                      <Check className="w-4 h-4 text-rosegold shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Booking Link */}
              <div className="pt-8 mt-auto">
                <Link
                  href={`/booking?package=${pkg.id}`}
                  className={`w-full text-center py-3 text-xs tracking-widest uppercase font-semibold transition-colors block ${
                    pkg.popular
                      ? 'bg-rosegold text-charcoal hover:bg-charcoal hover:text-cream'
                      : 'bg-charcoal text-cream hover:bg-rosegold hover:text-charcoal'
                  }`}
                >
                  Book Package
                </Link>
              </div>
            </div>
          ))}
        </section>

        {/* 2. Add-ons Menu */}
        <section className="bg-charcoal text-cream p-8 md:p-12 border border-cream/5 shadow-sm">
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="flex flex-col items-center text-center space-y-2">
              <span className="text-xs uppercase tracking-widest text-rosegold font-bold">The Details</span>
              <h2 className="font-serif text-2xl md:text-4xl">A La Carte Add-ons</h2>
              <p className="text-[11px] md:text-xs text-cream/60 max-w-sm font-sans leading-relaxed pt-1">
                Customize your booking experience. We accommodate travel fees and standby requests.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {servicesData.addons.map((addon) => (
                <div
                  key={addon.name}
                  className="border-b border-cream/10 pb-4 flex flex-col justify-between space-y-1"
                >
                  <div className="flex justify-between items-baseline">
                    <h4 className="text-xs md:text-sm font-semibold tracking-wide text-cream">{addon.name}</h4>
                    <span className="font-serif text-xs md:text-sm text-rosegold font-bold shrink-0">
                      {addon.price}
                    </span>
                  </div>
                  <p className="text-[11px] text-cream/50 leading-relaxed font-sans font-light">
                    {addon.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. FAQ Section */}
        <section className="max-w-3xl mx-auto w-full space-y-10">
          <div className="flex flex-col items-center text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-rosegold font-bold">Faq</span>
            <h2 className="font-serif text-2xl md:text-4xl">Frequently Asked Questions</h2>
            <p className="text-[11px] md:text-xs text-muted-grey max-w-sm font-sans leading-relaxed pt-1">
              Important details regarding booking structures, wedding trials, and sanitation protocols.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            {faqsData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="border border-charcoal/10 bg-cream">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-5 text-left text-xs md:text-sm tracking-wide text-charcoal font-semibold hover:text-rosegold transition-colors focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-rosegold transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? 'max-h-[200px] border-t border-charcoal/5' : 'max-h-0'
                    }`}
                  >
                    <p className="p-5 text-xs text-muted-grey leading-relaxed font-sans font-light">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
