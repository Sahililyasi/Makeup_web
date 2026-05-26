'use client';

import React from 'react';
import testimonials from '../data/testimonials.json';
import { Star } from 'lucide-react';

export default function TestimonialTicker() {
  // Duplicate testimonials array to enable seamless looping
  const tickerItems = [...testimonials, ...testimonials];

  return (
    <div className="bg-charcoal text-cream py-10 overflow-hidden border-y border-cream/10 relative">
      {/* Editorial Gradient overlays (fade edges) */}
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-charcoal to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-charcoal to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex w-[200%] animate-marquee hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing">
        {tickerItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="w-[300px] md:w-[450px] shrink-0 px-8 flex flex-col justify-between border-r border-cream/10"
          >
            {/* Stars */}
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-rosegold text-rosegold" />
              ))}
            </div>

            {/* Quote */}
            <p className="font-serif italic text-sm md:text-base leading-relaxed text-cream/90 flex-grow">
              &ldquo;{item.quote}&rdquo;
            </p>

            {/* Author Attribution */}
            <div className="mt-4 pt-3 border-t border-cream/5 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-rosegold font-medium">
                {item.author}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-grey">
                {item.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
