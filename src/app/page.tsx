'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, GraduationCap } from 'lucide-react';
import TestimonialTicker from '@/components/TestimonialTicker';
import { BRAND_CONFIG } from '@/config/branding';

export default function HomePage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center bg-charcoal overflow-hidden pt-16">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero_bg.png"
            alt="Editorial Makeup Palette Close-up"
            fill
            priority
            unoptimized
            className="object-cover opacity-35 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-cream flex flex-col items-center space-y-6">
          <motion.span
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="text-xs uppercase tracking-[0.5em] text-rosegold font-semibold"
          >
            Bespoke Beauty & Editorial Artistry
          </motion.span>
          
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="font-serif text-5xl md:text-8xl tracking-wide leading-[1.1] max-w-4xl"
          >
            Elevate Your <br />
            <span className="italic text-rosegold">Natural Essence</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-sm md:text-base text-cream/70 font-sans tracking-wide max-w-lg leading-relaxed font-light"
          >
            Jamshedpur-based celebrity and bridal makeup artist dedicated to creating flawless, high-definition skin transitions and red-carpet-worthy aesthetics.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="pt-6 flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md"
          >
            <Link
              href="/booking"
              className="bg-rosegold text-charcoal hover:bg-cream hover:text-charcoal px-8 py-3.5 text-xs tracking-widest uppercase font-semibold transition-all duration-300 rounded-none flex items-center justify-center gap-2"
            >
              <span>Request Booking</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/portfolio"
              className="border border-cream/30 text-cream hover:border-rosegold hover:text-rosegold px-8 py-3.5 text-xs tracking-widest uppercase transition-all duration-300 rounded-none flex items-center justify-center"
            >
              Explore Portfolio
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Editorial Bio Teaser */}
      <section className="py-24 md:py-32 bg-cream text-charcoal border-b border-charcoal/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Bio Image */}
          <div className="relative aspect-[3/4] overflow-hidden border border-charcoal/10 shadow-sm max-w-md mx-auto w-full">
            <Image
              src="/images/about_bio.png"
              alt={`${BRAND_CONFIG.artistName} Portrait`}
              width={400}
              height={533}
              unoptimized
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 border-[12px] border-cream/20 pointer-events-none" />
          </div>

          {/* Bio Details */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="flex flex-col space-y-6 text-left"
          >
            <motion.span variants={itemVariants} className="text-xs uppercase tracking-widest text-rosegold font-bold">
              Meet the Artist
            </motion.span>
            
            <motion.h2 variants={itemVariants} className="font-serif text-3xl md:text-5xl tracking-wide leading-tight">
              A Philosophy of <br />
              <span className="italic text-muted-grey">Subtle Sophistication</span>
            </motion.h2>

            <motion.p variants={itemVariants} className="text-sm text-muted-grey leading-relaxed font-sans font-light">
              Hi, I’m {BRAND_CONFIG.artistName}. With over a decade of experience across Jamshedpur, London, and Paris, I specialize in skin-centric makeup that translates beautifully in person and under studio lights. 
            </motion.p>

            <motion.p variants={itemVariants} className="text-sm text-muted-grey leading-relaxed font-sans font-light">
              My philosophy is centered on enhancing your unique structure rather than masking it. Using only elite skin preparation products and tailored, ultra-hygiene protocols, I ensure every client experiences the ultimate canvas.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-4 flex flex-col sm:flex-row gap-8 text-xs tracking-wider uppercase text-charcoal/90">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-rosegold shrink-0" />
                <span>Certified Elite Academy</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rosegold shrink-0" />
                <span>Medical-grade Hygiene</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-4">
              <Link
                href="/about"
                className="text-xs uppercase tracking-widest text-charcoal hover:text-rosegold transition-colors font-bold flex items-center gap-2 border-b border-charcoal/20 pb-1 w-max"
              >
                <span>Read Full Biography</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Featured Categories (Bridal, Glam, Editorial, SFX) */}
      <section className="py-24 md:py-32 bg-cream/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col space-y-16">
          <div className="flex flex-col items-center space-y-3">
            <span className="text-xs uppercase tracking-widest text-rosegold font-bold">Services Showcase</span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-wide">Signature Artistry Packages</h2>
            <div className="w-12 h-[1px] bg-rosegold/50 mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Bridal Artistry',
                desc: 'Flawless camera-ready skin prep, airbrush, and glowing details designed to last from vows to late-night dance.',
                img: '/images/bridal_after.png',
                link: '/services#pkg-bridal',
              },
              {
                title: 'Red Carpet Glam',
                desc: 'Tailored contouring, customized eyelash application, and long-wear sealing for galas and premium occasions.',
                img: '/images/sunset_glam.png',
                link: '/services#pkg-glam',
              },
              {
                title: 'Editorial / Runway',
                desc: 'Graphic linework, high-gloss finishes, and structural enhancements tailored for digital and print campaigns.',
                img: '/images/editorial_after.png',
                link: '/portfolio?cat=Editorial',
              },
              {
                title: 'Creative / SFX',
                desc: 'Avant-garde character designs, prosthetic attachments, and custom creations for theatrical and creative shoots.',
                img: '/images/sfx_creative.png',
                link: '/portfolio?cat=SFX/Creative',
              },
            ].map((cat, idx) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group flex flex-col bg-cream border border-charcoal/5 hover:border-rosegold/50 transition-all duration-300 text-left overflow-hidden shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 border-b border-charcoal/5">
                  <Image
                    src={cat.img}
                    alt={cat.title}
                    width={400}
                    height={300}
                    unoptimized
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors" />
                </div>
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl text-charcoal">{cat.title}</h3>
                    <p className="text-xs text-muted-grey font-sans leading-relaxed font-light">{cat.desc}</p>
                  </div>
                  <Link
                    href={cat.link}
                    className="text-[10px] uppercase tracking-widest text-charcoal hover:text-rosegold transition-colors font-bold flex items-center gap-1.5"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Testimonial rolling ticker */}
      <TestimonialTicker />

      {/* 5. Luxury Final CTA section */}
      <section className="py-24 md:py-32 bg-charcoal text-cream relative overflow-hidden">
        {/* Background Decorative Circles */}
        <div className="absolute -top-48 -left-48 w-96 h-96 rounded-full border border-cream/5 pointer-events-none" />
        <div className="absolute -bottom-48 -right-48 w-96 h-96 rounded-full border border-cream/5 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center space-y-8 relative z-10">
          <Sparkles className="w-8 h-8 text-rosegold animate-pulse" />
          
          <h2 className="font-serif text-3xl md:text-6xl tracking-wide leading-tight">
            Ready to Design Your <br />
            <span className="italic text-rosegold">Signature Look?</span>
          </h2>

          <p className="text-sm md:text-base text-cream/70 font-sans tracking-wide max-w-md leading-relaxed font-light">
            Secure your calendar date for weddings, campaigns, or private consultations. We will customize every details to suit your timeline.
          </p>

          <Link
            href="/booking"
            className="bg-rosegold text-charcoal hover:bg-cream hover:text-charcoal px-10 py-4 text-xs tracking-widest uppercase font-semibold transition-all duration-300 rounded-none flex items-center gap-2"
          >
            <span>Book Consultation Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
