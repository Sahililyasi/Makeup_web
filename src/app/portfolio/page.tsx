'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import portfolioData from '@/data/portfolio.json';
import ProjectCard from '@/components/ProjectCard';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { PortfolioItem } from '@/types';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProjectForSlider, setSelectedProjectForSlider] = useState<PortfolioItem | null>(null);

  // We can read initial category from query parameters if loaded from home links
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('cat');
      if (cat) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setActiveCategory(cat);
      }
    }
  }, []);

  const categories = ['All', 'Bridal', 'Glam', 'Editorial', 'SFX/Creative'];

  const filteredProjects = activeCategory === 'All'
    ? portfolioData
    : portfolioData.filter((p) => p.category === activeCategory);

  // Gather showcase projects that contain slider data
  const sliderProjects = portfolioData.filter((p) => p.slider !== null);

  return (
    <div className="py-24 md:py-32 bg-cream text-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col space-y-16">
        
        {/* Page Header */}
        <div className="flex flex-col items-center text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-rosegold font-bold">The Archives</span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide">Artistry Portfolio</h1>
          <p className="text-xs md:text-sm text-muted-grey font-sans max-w-lg leading-relaxed font-light">
            A curated selection of editorial covers, high-definition runway designs, and timeless bridal client transformations.
          </p>
          <div className="w-12 h-[1px] bg-rosegold/50 mt-4" />
        </div>

        {/* 1. Before/After Interactive Showcase */}
        <section className="space-y-8 bg-charcoal text-cream p-8 md:p-12 border border-cream/5 shadow-sm">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="flex items-center gap-1.5 text-rosegold text-xs uppercase tracking-widest font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Transformations</span>
            </div>
            <h2 className="font-serif text-2xl md:text-4xl">The Before & After Reveal</h2>
            <p className="text-[11px] md:text-xs text-cream/60 max-w-md font-sans leading-relaxed pt-1">
              Drag the slide divider from left to right to reveal the meticulous base detailing, structural contouring, and luminous glow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
            {sliderProjects.map((project) => (
              <div key={project.id} className="flex flex-col space-y-4">
                <BeforeAfterSlider
                  beforeImage={project.slider!.before}
                  afterImage={project.slider!.after}
                  beforeLabel={`${project.client} (Before)`}
                  afterLabel={`${project.client} (After)`}
                  heightClass="h-[300px] sm:h-[400px]"
                />
                <div className="text-center md:text-left">
                  <h3 className="font-serif text-lg text-rosegold">{project.title}</h3>
                  <p className="text-xs text-cream/70 leading-relaxed font-sans font-light mt-1">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Filterable Portfolio Grid */}
        <section className="space-y-10 pt-8">
          {/* Category Selector Links */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 border-b border-charcoal/10 pb-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs tracking-widest uppercase transition-all duration-300 relative ${
                  activeCategory === cat
                    ? 'text-rosegold font-semibold'
                    : 'text-charcoal/60 hover:text-charcoal'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.span
                    layoutId="portfolioUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-rosegold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Media Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={project.id}
                >
                  <ProjectCard
                    project={project}
                    onOpenSlider={(p) => setSelectedProjectForSlider(p)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

      </div>

      {/* Before/After Modal (Triggered by Card click if desired) */}
      <AnimatePresence>
        {selectedProjectForSlider && selectedProjectForSlider.slider && (
          <motion.div
            key="slider-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="bg-cream p-6 md:p-8 max-w-2xl w-full border border-charcoal/10 relative flex flex-col space-y-4"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProjectForSlider(null)}
                className="absolute top-4 right-4 text-charcoal hover:text-rosegold p-1"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <h2 className="font-serif text-2xl text-charcoal pr-8">
                {selectedProjectForSlider.title} Reveal
              </h2>

              <BeforeAfterSlider
                beforeImage={selectedProjectForSlider.slider.before}
                afterImage={selectedProjectForSlider.slider.after}
                beforeLabel="Before Session"
                afterLabel="After Session"
                heightClass="h-[300px] sm:h-[400px]"
              />

              <p className="text-xs text-muted-grey leading-relaxed font-sans font-light">
                {selectedProjectForSlider.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
