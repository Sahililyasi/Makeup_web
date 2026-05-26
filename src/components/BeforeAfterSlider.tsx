'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  heightClass?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before',
  afterLabel = 'After',
  heightClass = 'h-[400px] md:h-[500px]',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden select-none cursor-ew-resize group border border-charcoal/10 ${heightClass}`}
      onMouseDown={() => setIsDragging(true)}
      onTouchStart={() => setIsDragging(true)}
    >
      {/* Before Image (Base layer) */}
      <div className="relative w-full h-full">
        <Image
          src={beforeImage}
          alt="Before Make-up"
          fill
          unoptimized
          className="object-cover"
          draggable={false}
        />
        <div className="absolute bottom-4 left-4 bg-charcoal/80 backdrop-blur-sm text-cream px-3 py-1 text-[10px] tracking-widest uppercase z-10">
          {beforeLabel}
        </div>
      </div>

      {/* After Image (Clipped layer) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
      >
        <Image
          src={afterImage}
          alt="After Make-up"
          fill
          unoptimized
          className="object-cover"
          draggable={false}
        />
        <div className="absolute bottom-4 right-4 bg-rosegold/90 backdrop-blur-sm text-charcoal px-3 py-1 text-[10px] tracking-widest uppercase font-semibold z-10">
          {afterLabel}
        </div>
      </div>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-cream z-10 pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-cream border border-charcoal/10 shadow-lg flex items-center justify-center pointer-events-none">
          <div className="flex items-center justify-between w-4">
            <span className="text-[10px] text-charcoal font-bold select-none">‹</span>
            <span className="text-[10px] text-charcoal font-bold select-none">›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
