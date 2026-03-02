'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AnimatedGalleryItem from '@/components/AnimatedGalleryItem';

const galleryImages = Array.from({ length: 12 }, (_, i) => ({
  src: `/gallery/${i + 1}.png`,
  alt: `MJS Electrics project ${i + 1}`,
}));

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
    };
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [lightboxIndex]);

  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Gallery</h1>
          <p className="text-xl text-white/90">Our electrical work and completed projects across Melbourne</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <AnimatedGalleryItem
                key={image.src}
                src={image.src}
                alt={image.alt}
                delay={index * 80}
                onClick={() => setLightboxIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 transition"
            aria-label="Close"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div
            className="relative w-[90vw] max-w-6xl h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightboxIndex].src}
              alt={galleryImages[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-semibold mb-4 text-[#0B3C5D]">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-[#64748B]">
            Contact us today to discuss your electrical needs
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-[#1E5FA3] text-white px-8 py-3 rounded-brand font-semibold hover:shadow-lg hover:shadow-[#22D3EE]/20 transition"
          >
            Get in Touch
          </a>
        </div>
      </div>

      <Footer />
    </>
  );
}
