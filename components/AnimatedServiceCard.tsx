'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

interface AnimatedServiceCardProps {
  title: string;
  description: string;
  href: string;
  delay?: number;
}

export default function AnimatedServiceCard({ title, description, href, delay = 0 }: AnimatedServiceCardProps) {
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
      { threshold: 0.15 }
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
      className={`bg-white p-6 rounded-brand shadow-sm hover:shadow-lg transition-all duration-500 ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: prefersReducedMotion ? '0ms' : `${delay}ms` }}
    >
      <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">{title}</h3>
      <p className="text-[#64748B] mb-4 leading-relaxed">{description}</p>
      <Link 
        href={href} 
        className="text-[#1E5FA3] font-semibold hover:underline inline-flex items-center gap-1 group transition-colors"
      >
        Learn more
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
