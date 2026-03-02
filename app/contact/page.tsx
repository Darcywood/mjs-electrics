'use client';

import { useState } from 'react';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Button from '@/components/Button';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong');
      }

      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Failed to send message');
    }
  };

  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-brand-primary text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4">Contact Us</h1>
          <p className="text-xl text-neutral-light opacity-90">Get in touch for all your electrical needs</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="pt-6 pb-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="relative w-full aspect-video mb-8 rounded-brand overflow-hidden">
                <Image
                  src="/bulk/Untitled design-9.png"
                  alt="Professional electrical switchroom"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              </div>
              <h2 className="text-3xl font-semibold mb-6 text-brand-primary">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-neutral-cool font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-light rounded-brand focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-neutral-cool font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-light rounded-brand focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-neutral-cool font-medium mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-light rounded-brand focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                    placeholder="0418 338 915"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-neutral-cool font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-light rounded-brand focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                    placeholder="Tell us about your project..."
                  />
                </div>

                {status === 'success' && (
                  <p className="text-green-600 font-medium">Thank you for your message! We will get back to you soon.</p>
                )}
                {status === 'error' && (
                  <p className="text-red-600 font-medium">{errorMessage}</p>
                )}
                <Button 
                  type="submit" 
                  variant="primary" 
                  className="w-full"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-semibold mb-8 text-brand-primary">Get in Touch</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 p-4 bg-[#F1F5F9] rounded-brand hover:bg-[#E2E8F0] transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1E5FA3] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B3C5D] mb-1">Phone</h3>
                    <a href="tel:0418338915" className="text-[#64748B] hover:text-[#1E5FA3] transition block">0418 338 915</a>
                    <a href="tel:0383392229" className="text-[#64748B] hover:text-[#1E5FA3] transition block">(03) 8339 2229</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#F1F5F9] rounded-brand hover:bg-[#E2E8F0] transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1E5FA3] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B3C5D] mb-1">Email</h3>
                    <a href="mailto:info@mjselectrics.com.au" className="text-[#64748B] hover:text-[#1E5FA3] transition break-all">info@mjselectrics.com.au</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#F1F5F9] rounded-brand hover:bg-[#E2E8F0] transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1E5FA3] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B3C5D] mb-1">Location</h3>
                    <p className="text-[#64748B]">Melbourne & Surrounding Suburbs</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-[#F1F5F9] rounded-brand hover:bg-[#E2E8F0] transition-colors">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1E5FA3] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B3C5D] mb-1">Business Hours</h3>
                    <p className="text-[#64748B] text-sm">
                      Monday - Friday: 8:00 AM - 5:00 PM<br />
                      Saturday: 9:00 AM - 1:00 PM<br />
                      Sunday: Closed<br />
                      <span className="font-semibold text-[#0B3C5D]">Emergency: 24/7</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#0B3C5D] p-6 rounded-brand text-white">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#1E5FA3] rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-2 text-lg">Emergency Service</h3>
                    <p className="text-white/90 text-sm mb-4">
                      Need urgent electrical assistance? We provide 24/7 emergency electrical services 
                      for urgent repairs and safety concerns.
                    </p>
                    <a 
                      href="tel:0418338915" 
                      className="inline-flex items-center gap-2 bg-white text-[#0B3C5D] px-6 py-2 rounded-brand font-semibold hover:bg-[#1E5FA3] hover:text-white transition"
                    >
                      Call 0418 338 915
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
