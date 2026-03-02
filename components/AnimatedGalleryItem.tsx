'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface AnimatedGalleryItemProps {
  src: string;
  alt: string;
  delay?: number;
  className?: string;
  onClick?: () => void;
}

export default function AnimatedGalleryItem({ 
  src, 
  alt, 
  delay = 0, 
  className = '',
  onClick
}: AnimatedGalleryItemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, [delay]);

  const prefersReducedMotion = typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <button
      type="button"
      ref={ref}
      onClick={onClick}
      className={`relative overflow-hidden rounded-xl bg-[#E2E8F0] aspect-[4/3] w-full text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E5FA3] focus:ring-offset-2 ${className}`}
    >
      <div
        className={`h-full transition-all duration-700 ease-out ${
          isVisible || prefersReducedMotion
            ? 'opacity-100 scale-100'
            : 'opacity-0 scale-95'
        }`}
        style={{ transitionDelay: prefersReducedMotion ? '0ms' : `${delay}ms` }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </button>
  );
}
