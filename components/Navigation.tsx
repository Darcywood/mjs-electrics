'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        window.history.pushState({ menuOpen: true }, '');
      }
      return next;
    });
  };

  useEffect(() => {
    const handlePopState = () => {
      setIsMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-[60]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center">
              <Image 
                src="/Untitled design-6.png" 
                alt="MJS Electrics Logo" 
                width={150} 
                height={60}
                className="h-12 w-auto"
                priority
              />
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/about" className="text-[#64748B] hover:text-[#1E5FA3] transition font-medium">
                About
              </Link>
              <Link href="/services" className="text-[#64748B] hover:text-[#1E5FA3] transition font-medium">
                Our Services
              </Link>
              <Link href="/gallery" className="text-[#64748B] hover:text-[#1E5FA3] transition font-medium">
                Gallery
              </Link>
              <Link href="/contact" className="text-[#64748B] hover:text-[#1E5FA3] transition font-medium">
                Contact
              </Link>
            </div>
            
            <button 
              onClick={toggleMenu}
              className="md:hidden w-12 h-12 rounded-full bg-[#F1F5F9] hover:bg-white border-2 border-[#64748B] flex items-center justify-center text-[#64748B] focus:outline-none transition-all duration-300 relative z-[70]"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 md:hidden transition-opacity duration-300"
          onClick={toggleMenu}
        />
      )}

      {/* Slide-in Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end p-4">
          <button 
            onClick={toggleMenu}
            className="w-12 h-12 rounded-full bg-[#F1F5F9] hover:bg-white border-2 border-[#64748B] flex items-center justify-center text-[#64748B] focus:outline-none transition-all duration-300"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex flex-col h-full px-6 pb-6">
          <Link 
            href="/about" 
            className="text-[#64748B] hover:text-[#1E5FA3] transition py-4 text-lg font-semibold border-b border-[#F1F5F9]"
            onClick={() => setIsMenuOpen(false)}
          >
            About
          </Link>
          <Link 
            href="/services" 
            className="text-[#64748B] hover:text-[#1E5FA3] transition py-4 text-lg font-semibold border-b border-[#F1F5F9]"
            onClick={() => setIsMenuOpen(false)}
          >
            Our Services
          </Link>
          <Link 
            href="/gallery" 
            className="text-[#64748B] hover:text-[#1E5FA3] transition py-4 text-lg font-semibold border-b border-[#F1F5F9]"
            onClick={() => setIsMenuOpen(false)}
          >
            Gallery
          </Link>
          <Link 
            href="/contact" 
            className="text-[#64748B] hover:text-[#1E5FA3] transition py-4 text-lg font-semibold border-b border-[#F1F5F9]"
            onClick={() => setIsMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
