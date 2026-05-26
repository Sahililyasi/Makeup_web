'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/branding';

export default function Footer() {
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const currentYear = mounted ? new Date().getFullYear() : 2026;

  return (
    <footer className="bg-charcoal text-cream pt-20 pb-10 mt-auto border-t border-cream/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Branding Info */}
        <div className="flex flex-col space-y-4 md:col-span-1">
          <Link href="/" className="font-serif text-3xl tracking-widest hover:opacity-80 transition-opacity">
            A U R A
          </Link>
          <p className="text-xs text-cream/60 leading-relaxed font-sans max-w-xs">
            Bespoke editorial, bridal, and high-fashion makeup services designed to elevate and reveal your true essence.
          </p>
          <div className="flex items-center space-x-4 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-cream/70 hover:text-rosegold transition-colors" aria-label="Instagram">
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
                className="w-5 h-5"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href={`mailto:${BRAND_CONFIG.email}`} className="text-cream/70 hover:text-rosegold transition-colors" aria-label="Email">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Navigation Quick Links */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-serif text-lg tracking-wider text-rosegold">Navigation</h3>
          <ul className="space-y-2 text-xs text-cream/70">
            <li>
              <Link href="/" className="hover:text-cream transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/portfolio" className="hover:text-cream transition-colors">Portfolio Gallery</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-cream transition-colors">Services & Packages</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-cream transition-colors">About & Experience</Link>
            </li>
            <li>
              <Link href="/booking" className="hover:text-cream transition-colors">Request Consultation</Link>
            </li>
          </ul>
        </div>

        {/* Contact and Location */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-serif text-lg tracking-wider text-rosegold">The Studio</h3>
          <ul className="space-y-3 text-xs text-cream/70">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 text-rosegold/80" />
              <span>{BRAND_CONFIG.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0 text-rosegold/80" />
              <span>{BRAND_CONFIG.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0 text-rosegold/80" />
              <span>{BRAND_CONFIG.email}</span>
            </li>
            <li className="flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0 text-rosegold/80"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              {BRAND_CONFIG.whatsappUrl ? (
                <a
                  href={BRAND_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cream transition-colors underline decoration-rosegold decoration-1 underline-offset-4"
                >
                  Join our WhatsApp Channel
                </a>
              ) : (
                <span className="text-cream/50 italic">WhatsApp Channel – Coming Soon</span>
              )}
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="flex flex-col space-y-4">
          <h3 className="font-serif text-lg tracking-wider text-rosegold">Private Registry</h3>
          <p className="text-xs text-cream/60 leading-relaxed">
            Subscribe for seasonal masterclasses, beauty guides, and exclusive client openings.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center border-b border-cream/30 pb-1">
            <input
              type="email"
              placeholder="YOUR EMAIL"
              className="bg-transparent text-cream border-none focus:outline-none text-xs w-full py-1 tracking-widest placeholder:text-cream/30"
              required
            />
            <button type="submit" className="text-xs uppercase tracking-widest text-rosegold hover:text-cream transition-colors">
              JOIN
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest uppercase text-cream/40 space-y-4 md:space-y-0">
        <div>
          © {currentYear} {BRAND_CONFIG.name.toUpperCase()}. ALL RIGHTS RESERVED.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-cream transition-colors">Hygiene Protocol PDF</a>
        </div>
      </div>
    </footer>
  );
}
