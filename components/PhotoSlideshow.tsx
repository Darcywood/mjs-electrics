'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function PhotoSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Slideshow images - mobile and desktop images configured
  const slides = [
    { 
      id: 1, 
      mobile: '/Homepage-mobile-slideshow/1.png', 
      desktop: '/homepage-desktop-slideshow/1.png', 
      alt: 'MJS Electrics Project 1' 
    },
    { 
      id: 2, 
      mobile: '/Homepage-mobile-slideshow/2.png', 
      desktop: '/homepage-desktop-slideshow/2.png', 
      alt: 'MJS Electrics Project 2' 
    },
    { 
      id: 3, 
      mobile: '/Homepage-mobile-slideshow/3.png', 
      desktop: '/homepage-desktop-slideshow/3.png', 
      alt: 'MJS Electrics Project 3' 
    },
    { 
      id: 4, 
      mobile: '/Homepage-mobile-slideshow/4.png', 
      desktop: '/homepage-desktop-slideshow/4.png', 
      alt: 'MJS Electrics Project 4' 
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0B3C5D]">
      {/* Slideshow Container */}
      <div className="relative h-full w-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Mobile Image */}
            <div className="md:hidden relative w-full h-full">
              <Image
                src={slide.mobile}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
                quality={85}
              />
            </div>

            {/* Desktop Image */}
            <div className="hidden md:block relative w-full h-full">
              <Image
                src={slide.desktop}
                alt={slide.alt}
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
                quality={90}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
