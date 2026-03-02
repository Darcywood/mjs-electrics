'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

export default function LightningLogo() {
  const [isVisible, setIsVisible] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // After animation completes, show final logo
            setTimeout(() => {
              setIsComplete(true);
            }, 2000);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section 
      ref={sectionRef}
      className="bg-[#0B3C5D] py-20 md:py-24 relative overflow-hidden"
      aria-label="MJS Electrics Logo"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center min-h-[300px] md:min-h-[400px]">
          {/* Always show logo, animate on scroll */}
          <div className={`transition-all duration-1000 ${isVisible && !isComplete ? 'scale-105' : 'scale-100'}`}>
            <Image 
              src="/Untitled design-6.png" 
              alt="MJS Electrics Logo" 
              width={300} 
              height={120}
              className={`h-auto w-full max-w-md mx-auto brightness-0 invert transition-all duration-1000 ${
                isVisible && !isComplete && !prefersReducedMotion 
                  ? 'drop-shadow-[0_0_30px_rgba(34,211,238,0.6)]' 
                  : 'drop-shadow-none'
              }`}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
