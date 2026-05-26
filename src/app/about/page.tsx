'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldAlert, Award, Star, BookOpen, Check } from 'lucide-react';
import Link from 'next/link';
import { BRAND_CONFIG } from '@/config/branding';

export default function AboutPage() {
  const achievements = [
    {
      title: 'Certified Master Artistry',
      desc: 'Graduated top of class from the London School of Beauty & Make-up.',
      icon: Award,
    },
    {
      title: 'Vogue & L&apos;Officiel Editorial',
      desc: 'Lead artist for multiple print covers and digital beauty campaigns.',
      icon: Star,
    },
    {
      title: 'Masterclass Educator',
      desc: 'Trained over 500 beauty professionals and private clients in advanced skin prep.',
      icon: BookOpen,
    },
  ];

  const hygieneProtocols = [
    'Brushes are thoroughly washed with sanitizing soap, conditioned, and misted with 99% Isopropyl Alcohol between every client.',
    'Products (creams, lipsticks, concealers) are scraped onto sterile stainless steel palettes with metal spatulas—never applied directly.',
    'Strict double-dipping ban. Single-use mascara wands, lip brushes, and cotton pads are immediately discarded.',
    'A dedicated HEPA air purification system runs inside the Jamshedpur studio during all appointments.',
    'Sanitation of all vanity workspace countertops, chairs, and lighting structures occurs prior to client arrival.'
  ];

  return (
    <div className="py-24 md:py-32 bg-cream text-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col space-y-24">
        
        {/* Page Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-rosegold font-bold">The Artist</span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide">About {BRAND_CONFIG.artistName}</h1>
          <p className="text-xs md:text-sm text-muted-grey font-sans max-w-lg leading-relaxed font-light">
            Blending structure, light, and clinical skin-preparation to craft bespoke editorial beauty.
          </p>
          <div className="w-12 h-[1px] bg-rosegold/50 mt-4" />
        </div>

        {/* Biography Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[3/4] overflow-hidden border border-charcoal/10 shadow-sm max-w-md mx-auto w-full">
            <Image
              src="/images/about_bio.png"
              alt={`${BRAND_CONFIG.artistName} Artistry portrait`}
              width={400}
              height={533}
              unoptimized
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 border-[12px] border-cream/20 pointer-events-none" />
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-2xl md:text-4xl tracking-wide">
              The Journey of <br />
              <span className="italic text-rosegold">Creative Refinement</span>
            </h2>
            <p className="text-xs md:text-sm text-muted-grey leading-relaxed font-sans font-light">
              {BRAND_CONFIG.artistName} is an internationally acclaimed makeup artist with over twelve years of professional skin-focus styling. Rooted in Jamshedpur, Jharkhand and operating worldwide, Zara&apos;s work has graced high-fashion runways, global magazine covers, and luxury destination weddings.
            </p>
            <p className="text-xs md:text-sm text-muted-grey leading-relaxed font-sans font-light">
              She began her training at the London School of Beauty, transitioning rapidly into runway assisting for Paris Fashion Week. Her style is characterized by &ldquo;lit-from-within&rdquo; glass skin, precision graphic elements, and an obsession with skin health.
            </p>
            <p className="text-xs md:text-sm text-muted-grey leading-relaxed font-sans font-light">
              Every appointment is treated as an editorial collaboration. She takes the time to study your facial structure, muscle movement, and skin texture to ensure look longevity and camera compatibility.
            </p>
          </div>
        </section>

        {/* Credentials Grid */}
        <section className="space-y-12">
          <h2 className="font-serif text-2xl md:text-3xl text-center">Certifications & Milestones</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((ach) => {
              const Icon = ach.icon;
              return (
                <div key={ach.title} className="border border-charcoal/10 p-6 flex flex-col space-y-3 bg-cream shadow-sm">
                  <Icon className="w-6 h-6 text-rosegold" />
                  <h3 className="font-serif text-lg text-charcoal">{ach.title}</h3>
                  <p className="text-xs text-muted-grey font-sans leading-relaxed font-light">{ach.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Career Timeline */}
        <section className="space-y-12">
          <h2 className="font-serif text-2xl md:text-3xl text-center">Professional Timeline</h2>
          <div className="relative border-l border-charcoal/10 ml-4 md:ml-32 space-y-8">
            {[
              { year: '2023 - Present', title: 'Independent Studio, Jamshedpur', details: 'Operating private luxury beauty registry for destination brides and VIP gala clients.' },
              { year: '2019 - 2022', title: 'Runway Team Lead, London Fashion Week', details: 'Managed a team of 15 artists back-of-house executing consistent graphic and glass-skin looks.' },
              { year: '2015 - 2018', title: 'Senior Editorial Stylist, Vogue Partner', details: 'Assisted principal makeup directors on studio campaign sets and outdoor editorial layouts.' },
              { year: '2013 - 2014', title: 'Master Academy Honors Graduate', details: 'Completed intensive master credentials focusing on HD photographic lighting aesthetics.' }
            ].map((node, index) => (
              <div key={index} className="relative pl-6 md:pl-12">
                <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-rosegold border border-cream" />
                <div className="flex flex-col md:flex-row md:items-baseline md:gap-4">
                  <span className="text-xs font-bold text-rosegold uppercase tracking-widest">{node.year}</span>
                  <h3 className="font-serif text-lg text-charcoal">{node.title}</h3>
                </div>
                <p className="text-xs text-muted-grey font-sans leading-relaxed font-light mt-1 max-w-xl">
                  {node.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Hygiene & Sanitation Standards (CRITICAL FOR MAKEUP ARTISTRY) */}
        <section className="bg-charcoal text-cream p-8 md:p-12 border border-cream/5 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="space-y-4 lg:col-span-1">
              <div className="flex items-center gap-2 text-rosegold">
                <ShieldAlert className="w-6 h-6 shrink-0" />
                <span className="text-xs uppercase tracking-widest font-bold">Client Protection</span>
              </div>
              <h2 className="font-serif text-2xl md:text-4xl leading-tight">
                Our Medical-Grade <br />
                <span className="italic text-rosegold">Sanitization Oath</span>
              </h2>
              <p className="text-[11px] md:text-xs text-cream/60 leading-relaxed font-sans font-light">
                Professional makeup artistry requires uncompromising hygiene standards. I practice hospital-grade disinfection techniques to ensure complete skin-safety and product sterility.
              </p>
            </div>

            <div className="lg:col-span-2 space-y-4 bg-cream/5 p-6 border border-cream/10">
              {hygieneProtocols.map((protocol, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-rosegold/20 text-rosegold flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <p className="text-xs md:text-sm text-cream/80 leading-relaxed font-sans font-light">
                    {protocol}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Booking CTA */}
        <div className="text-center pt-8">
          <Link
            href="/booking"
            className="bg-charcoal text-cream hover:bg-rosegold hover:text-charcoal px-10 py-4 text-xs tracking-widest uppercase font-semibold transition-all duration-300 rounded-none inline-block"
          >
            Schedule Consultation With Zara
          </Link>
        </div>

      </div>
    </div>
  );
}
