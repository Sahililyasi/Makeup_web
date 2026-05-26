'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, MapPin } from 'lucide-react';
import { PortfolioItem } from '@/types';

interface ProjectCardProps {
  project: PortfolioItem;
  onOpenSlider?: (project: PortfolioItem) => void;
}

export default function ProjectCard({ project, onOpenSlider }: ProjectCardProps) {
  const hasSlider = !!project.slider;

  return (
    <div className="group flex flex-col space-y-3 bg-transparent">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/5] bg-neutral-100 border border-charcoal/5">
        <Image
          src={project.image}
          alt={project.title}
          width={400}
          height={500}
          unoptimized
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Hover overlay for quick interactions */}
        <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          {hasSlider ? (
            <button
              onClick={() => onOpenSlider && onOpenSlider(project)}
              className="bg-cream text-charcoal px-4 py-2 text-xs tracking-widest uppercase font-semibold hover:bg-rosegold hover:text-charcoal transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-rosegold" />
              <span>Interactive Slider</span>
            </button>
          ) : (
            <span className="text-cream text-xs tracking-widest uppercase border border-cream/50 px-4 py-2">
              View Work
            </span>
          )}
        </div>

        {/* Category Tag (Top Left) */}
        <span className="absolute top-4 left-4 bg-cream/90 backdrop-blur-sm text-charcoal text-[9px] tracking-widest uppercase px-2 py-0.5 font-medium border border-charcoal/5">
          {project.category}
        </span>

        {/* Interactive Badge (Top Right) */}
        {hasSlider && (
          <span className="absolute top-4 right-4 bg-rosegold text-charcoal text-[8px] tracking-widest uppercase px-2 py-0.5 font-bold shadow-sm">
            Before / After
          </span>
        )}
      </div>

      {/* Description / Metadata */}
      <div className="flex flex-col space-y-1">
        <div className="flex justify-between items-baseline">
          <h3 className="font-serif text-lg text-charcoal group-hover:text-rosegold transition-colors">
            {project.title}
          </h3>
          <span className="text-[10px] tracking-wider text-muted-grey uppercase">
            {project.client}
          </span>
        </div>
        <p className="text-xs text-muted-grey font-sans line-clamp-2 leading-relaxed">
          {project.description}
        </p>
        <div className="flex items-center text-[9px] text-muted-grey tracking-wider uppercase gap-1 pt-1 border-t border-charcoal/5">
          <MapPin className="w-2.5 h-2.5 text-rosegold/70" />
          <span>{project.location}</span>
        </div>
      </div>
    </div>
  );
}
