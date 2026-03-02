'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface AnimatedCapabilityProps {
  number: string;
  title: string;
  description: string;
  imageSrc?: string;
  delay?: number;
}

export default function AnimatedCapability({ number, title, description, imageSrc, delay = 0 }: AnimatedCapabilityProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ease-out ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="bg-white border-2 border-[#F1F5F9] rounded-brand p-8 h-full flex flex-col items-center">
        {imageSrc && (
          <div className="relative w-full aspect-video mb-4 rounded-brand overflow-hidden">
            <Image
              src={imageSrc}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        )}
        <div
          className={`bg-[#1E5FA3] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-700 ease-out ${
            isVisible || prefersReducedMotion
              ? 'scale-100 opacity-100'
              : 'scale-75 opacity-0'
          }`}
          style={{ transitionDelay: prefersReducedMotion ? '0ms' : `${delay + 100}ms` }}
        >
          <span className="text-3xl text-white font-semibold">{number}</span>
        </div>
        <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">{title}</h3>
        <p className="text-[#64748B]">{description}</p>
      </div>
    </div>
  );
}
