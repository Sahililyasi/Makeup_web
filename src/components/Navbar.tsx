'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG } from '@/config/branding';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Scroll handler for background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services & Pricing', path: '/services' },
    { name: 'About & Philosophy', path: '/about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/80 backdrop-blur-md border-b border-charcoal/5 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Brand */}
          <Link
            href="/"
            className="font-serif text-2xl tracking-widest text-charcoal hover:opacity-80 transition-opacity flex flex-col"
          >
            <span className="font-bold">A U R A</span>
            <span className="text-[9px] tracking-[0.4em] uppercase text-muted-grey -mt-1">
              by {BRAND_CONFIG.artistName}
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className="relative py-1 text-sm tracking-wider uppercase transition-colors text-charcoal/80 hover:text-charcoal"
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-rosegold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Booking CTA Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/booking"
              className="group relative overflow-hidden bg-charcoal text-cream px-6 py-2.5 text-xs tracking-widest uppercase hover:bg-rosegold hover:text-charcoal transition-all duration-500 rounded-none flex items-center gap-2"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-55 md:hidden text-charcoal p-2 focus:outline-none hover:text-rosegold transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation Backdrop and Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-charcoal/40 backdrop-blur-sm md:hidden"
          />
        )}

        {isOpen && (
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-[75%] max-w-xs z-45 bg-cream shadow-2xl p-8 pt-24 pb-12 flex flex-col justify-between md:hidden border-l border-charcoal/5"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, index) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={link.path}
                >
                  <Link
                    href={link.path}
                    className={`font-serif text-2xl tracking-wide block hover:text-rosegold transition-colors ${
                      pathname === link.path ? 'text-rosegold' : 'text-charcoal'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex flex-col space-y-6 border-t border-charcoal/10 pt-8"
            >
              <Link
                href="/booking"
                className="w-full text-center bg-charcoal text-cream py-3.5 text-xs tracking-widest uppercase hover:bg-rosegold hover:text-charcoal transition-colors flex items-center justify-center gap-2 font-semibold"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-center text-[10px] tracking-wider text-muted-grey uppercase">
                {BRAND_CONFIG.email}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
