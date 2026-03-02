'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AnimatedSection from '@/components/AnimatedSection';

export default function About() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">About Us</h1>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-6">What we do</h2>
            <p className="text-xl text-[#64748B] mb-6 leading-relaxed">
              MJS Electrics has over 30 years of experience in delivering high quality electrical solutions 
              across a range of environments and disciplines. With a focus on commercial, residential, and 
              industrial electrical services, Melbourne communities are at the core of what we do. We seek to 
              build reliable electrical systems that endure and continue to create value for years to come.
            </p>
            <p className="text-lg text-[#64748B] leading-relaxed">
              We deliver and maintain professional electrical installations that can be used and enjoyed by 
              businesses and homeowners at every level, supporting the growth of the communities that surround them.
            </p>
          </div>
        </div>
      </section>

      {/* Image Section with Animation */}
      <AnimatedImageSection />

      {/* Quick Links */}
      <section className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:justify-center gap-6 text-center">
              <AnimatedSection delay={0}>
                <a href="#how-we-help" className="text-[#1E5FA3] hover:text-[#0B3C5D] font-medium transition block">
                  How we can help
                </a>
              </AnimatedSection>
              <AnimatedSection delay={100}>
                <a href="#how-we-work" className="text-[#1E5FA3] hover:text-[#0B3C5D] font-medium transition block">
                  How we work
                </a>
              </AnimatedSection>
              <AnimatedSection delay={200}>
                <a href="#where-we-operate" className="text-[#1E5FA3] hover:text-[#0B3C5D] font-medium transition block">
                  Where we operate
                </a>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-4">Our Story</h2>
              <h3 className="text-2xl font-medium text-[#64748B] mb-12">Strategic Foundations for the Future of Electrical Services</h3>
            </AnimatedSection>
            
            <div className="space-y-12">
              {/* Timeline Item 1 */}
              <AnimatedSection delay={0}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-[#0B3C5D] rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">1995</span>
                    </div>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-[#E2E8F0] pl-6">
                    <p className="text-lg text-[#64748B] leading-relaxed">
                      MJS Electrics is established, seeing a need for high-quality, personalised electrical services 
                      built on trust and integrity. The company begins serving residential and commercial clients 
                      across Melbourne.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Timeline Item 2 */}
              <AnimatedSection delay={150}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-[#0B3C5D] rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">2005</span>
                    </div>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-[#E2E8F0] pl-6">
                    <p className="text-lg text-[#64748B] leading-relaxed">
                      MJS Electrics expands its services, growing to a team with experience in all facets of 
                      electrical design, installation, and maintenance. The company establishes its maintenance 
                      division, evolving into a leading electrical services company offering project management, 
                      electrical installations, maintenance and ongoing support - all delivered to the highest 
                      industry standards.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Timeline Item 3 */}
              <AnimatedSection delay={300}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-[#0B3C5D] rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">2015</span>
                    </div>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-[#E2E8F0] pl-6">
                    <p className="text-lg text-[#64748B] leading-relaxed">
                      Systems are continually developed and maintained to manage project outcomes, from the initial 
                      design work and specification, through the construction of projects and finally to the 
                      commissioning and installation of electrical systems. MJS Electrics builds its reputation 
                      for quality and reliability.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Timeline Item 4 */}
              <AnimatedSection delay={450}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-[#0B3C5D] rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">2020</span>
                    </div>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-[#E2E8F0] pl-6">
                    <p className="text-lg text-[#64748B] leading-relaxed">
                      MJS Electrics continues to build its reputation with major projects including schools, 
                      sporting facilities, car parks, and government buildings. The company develops strong 
                      partnerships with councils, developers, and commercial clients across Melbourne.
                    </p>
                  </div>
                </div>
              </AnimatedSection>

              {/* Timeline Item 5 */}
              <AnimatedSection delay={600}>
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-[#1E5FA3] rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">2025</span>
                    </div>
                  </div>
                  <div className="flex-1 pl-6">
                    <p className="text-lg text-[#64748B] leading-relaxed">
                      With over 30 years of experience, MJS Electrics sets its sights higher. The business 
                      continues to cement its focus and expertise in delivering high quality electrical services 
                      for organisations across Melbourne and lays the foundations for a strong future.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission and Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-12 text-center">VISION, MISSION AND VALUES</h2>
            
            {/* Vision */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">VISION</h3>
              <p className="text-lg text-[#64748B] leading-relaxed">
                To be the leading force in electrical services, delivering high-quality installations that enhance 
                communities, support businesses, and stand the test of time.
              </p>
            </div>

            {/* Mission */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">MISSION</h3>
              <p className="text-lg text-[#64748B] leading-relaxed">
                To be the trusted team clients rely on to deliver safe, high-quality, and future-ready electrical 
                solutions for residential, commercial, and industrial projects.
              </p>
            </div>

            {/* Values */}
            <div>
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-8">OUR VALUES</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-[#0B3C5D] mb-3">Safety First</h4>
                  <p className="text-[#64748B] leading-relaxed">
                    We prioritise the health and wellbeing of our people, partners, and the public. Every decision 
                    we make is grounded in a commitment to safe practices, risk mitigation, and continuous safety 
                    improvement - on every site, every day.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-[#0B3C5D] mb-3">Integrity & Accountability</h4>
                  <p className="text-[#64748B] leading-relaxed">
                    We act with honesty, transparency, and respect. We take ownership of our work and stand by our 
                    commitments, building trust through consistent delivery and ethical conduct at all levels of our business.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-[#0B3C5D] mb-3">Quality & Excellence</h4>
                  <p className="text-[#64748B] leading-relaxed">
                    We strive for excellence in everything we build. From planning to execution, we uphold the highest 
                    standards of craftsmanship, innovation, and performance to deliver durable, high-functioning electrical systems.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-[#0B3C5D] mb-3">Teamwork & Collaboration</h4>
                  <p className="text-[#64748B] leading-relaxed">
                    We believe great results come from working together. Our success is driven by open communication, 
                    strong partnerships, and a shared commitment to achieving outcomes that exceed expectations - for 
                    our clients and communities.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 bg-[#F1F5F9] p-8 rounded-brand text-center">
              <p className="text-lg text-[#64748B] italic">
                Every project we work on has a personal touch.
              </p>
              <p className="text-lg text-[#64748B] mt-4">
                We guarantee the quality and longevity of our work, getting the foundation right from the outset 
                to ensure reliable electrical systems for years to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Can Help */}
      <section id="how-we-help" className="py-20 bg-[#F1F5F9]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-6 text-center">How we can help</h2>
              <div className="bg-white p-8 rounded-brand shadow-sm mb-8">
                <p className="text-lg text-[#64748B] mb-6 leading-relaxed">
                  MJS Electrics is an independently operated firm that delivers electrical services across Melbourne, 
                  surrounding suburbs, and throughout Victoria. We work with residential homeowners, commercial 
                  businesses, industrial facilities, and government organisations.
                </p>
                <p className="text-lg text-[#64748B] mb-6 leading-relaxed">
                  Our key difference is in our mindset. We provide the comprehensive delivery capabilities and service 
                  standards of a larger organisation, with the agility and personal touch of a local business. Whether 
                  you're a homeowner needing a simple repair or a large organisation planning a major installation, 
                  you'll receive the same level of professionalism and attention to detail.
                </p>
                <p className="text-lg text-[#64748B] mb-6 leading-relaxed">
                  We collaborate with homeowners, businesses, organisations and local councils to create robust and 
                  forward-looking electrical systems and installations. From residential rewiring and smart home 
                  installations to commercial fitouts and industrial projects, we deliver integrated solutions from 
                  planning and design through to installation and maintenance.
                </p>
                <p className="text-lg text-[#64748B] leading-relaxed font-medium">
                  With years of experience on the tools, we believe in rolling up our sleeves and putting our strong 
                  work ethic to use. Our team can be found out on site, getting the work done - whether that's in your 
                  home, your business, or a major commercial facility.
                </p>
              </div>
            </AnimatedSection>
            
            <div className="grid md:grid-cols-3 gap-6">
              <AnimatedSection delay={0}>
                <a href="/services/residential" className="bg-white p-8 rounded-brand shadow-sm hover:shadow-lg transition-all duration-300 text-center group border-2 border-transparent hover:border-[#1E5FA3] block h-full">
                  <div className="bg-[#F1F5F9] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1E5FA3] transition-colors duration-300">
                    <svg className="w-8 h-8 text-[#0B3C5D] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-[#0B3C5D] mb-3 group-hover:text-[#1E5FA3] transition-colors duration-300">Residential Electrical</h4>
                  <p className="text-sm text-[#64748B]">
                    Complete electrical services for homes, including new builds, renovations, rewiring, and repairs.
                  </p>
                </a>
              </AnimatedSection>
              
              <AnimatedSection delay={100}>
                <a href="/services/commercial" className="bg-white p-8 rounded-brand shadow-sm hover:shadow-lg transition-all duration-300 text-center group border-2 border-transparent hover:border-[#1E5FA3] block h-full">
                  <div className="bg-[#F1F5F9] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1E5FA3] transition-colors duration-300">
                    <svg className="w-8 h-8 text-[#0B3C5D] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-[#0B3C5D] mb-3 group-hover:text-[#1E5FA3] transition-colors duration-300">Commercial Electrical</h4>
                  <p className="text-sm text-[#64748B]">
                    Professional electrical services for businesses, schools, sporting facilities, and government buildings.
                  </p>
                </a>
              </AnimatedSection>
              
              <AnimatedSection delay={200}>
                <a href="/services/maintenance" className="bg-white p-8 rounded-brand shadow-sm hover:shadow-lg transition-all duration-300 text-center group border-2 border-transparent hover:border-[#1E5FA3] block h-full">
                  <div className="bg-[#F1F5F9] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1E5FA3] transition-colors duration-300">
                    <svg className="w-8 h-8 text-[#0B3C5D] group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-[#0B3C5D] mb-3 group-hover:text-[#1E5FA3] transition-colors duration-300">Maintenance</h4>
                  <p className="text-sm text-[#64748B]">
                    Ongoing maintenance and repairs for residential, commercial, and industrial electrical systems.
                  </p>
                </a>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section id="how-we-work" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection delay={100}>
              <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-12 text-center">How we work</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-[#0B3C5D] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-semibold">01</span>
                </div>
                <h4 className="font-semibold text-[#0B3C5D] mb-3">Planning & Design</h4>
                <p className="text-sm text-[#64748B]">
                  Expert electrical design and planning tailored to your project requirements
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#0B3C5D] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-semibold">02</span>
                </div>
                <h4 className="font-semibold text-[#0B3C5D] mb-3">Installation</h4>
                <p className="text-sm text-[#64748B]">
                  Safe, efficient installations with structured project management
                </p>
              </div>
              
              <div className="text-center">
                <div className="bg-[#0B3C5D] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-semibold">03</span>
                </div>
                <h4 className="font-semibold text-[#0B3C5D] mb-3">Maintenance</h4>
                <p className="text-sm text-[#64748B]">
                  Ongoing support and maintenance to keep systems running reliably
                </p>
              </div>
            </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Where We Operate */}
      <section id="where-we-operate" className="py-20 bg-[#F1F5F9]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection delay={200}>
              <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-6 text-center">Where We Operate</h2>
              <p className="text-lg text-[#64748B] text-center mb-12 max-w-2xl mx-auto leading-relaxed">
                MJS Electrics provides electrical services across Victoria, with a strong focus on Melbourne and 
                surrounding suburbs. Our team travels throughout the state to deliver professional electrical solutions 
                for projects of all sizes.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-brand shadow-sm text-center">
                  <div className="bg-[#0B3C5D] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#0B3C5D] mb-2">Melbourne Metro</h3>
                  <p className="text-sm text-[#64748B]">
                    Comprehensive coverage across all Melbourne metropolitan areas, from inner suburbs to outer regions.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-brand shadow-sm text-center">
                  <div className="bg-[#0B3C5D] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#0B3C5D] mb-2">Surrounding Suburbs</h3>
                  <p className="text-sm text-[#64748B]">
                    Regular service to outer Melbourne suburbs and regional areas within easy reach of the city.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-brand shadow-sm text-center">
                  <div className="bg-[#0B3C5D] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#0B3C5D] mb-2">Regional Victoria</h3>
                  <p className="text-sm text-[#64748B]">
                    We travel throughout Victoria for larger projects, infrastructure work, and commercial installations.
                  </p>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-brand shadow-sm">
                <h3 className="text-xl font-semibold text-[#0B3C5D] mb-4 text-center">Statewide Coverage</h3>
                <p className="text-[#64748B] mb-4 leading-relaxed">
                  While our primary service area is Melbourne and surrounding suburbs, MJS Electrics has the capability 
                  and experience to work on projects throughout Victoria. We regularly travel to regional areas for:
                </p>
                <ul className="space-y-2 text-[#64748B] max-w-2xl mx-auto">
                  <li className="flex items-start">
                    <span className="text-[#1E5FA3] mr-3 mt-1">•</span>
                    <span>Large-scale commercial and industrial projects</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#1E5FA3] mr-3 mt-1">•</span>
                    <span>Infrastructure and civil electrical works</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#1E5FA3] mr-3 mt-1">•</span>
                    <span>Multi-site installations and maintenance contracts</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#1E5FA3] mr-3 mt-1">•</span>
                    <span>Government and council projects</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[#1E5FA3] mr-3 mt-1">•</span>
                    <span>Educational facilities and sporting venues</span>
                  </li>
                </ul>
                <p className="text-[#64748B] mt-6 leading-relaxed text-center">
                  Our mobile team structure allows us to efficiently manage projects across Victoria while maintaining 
                  the same high standards of quality and service you expect from MJS Electrics.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="py-20 bg-[#0B3C5D] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-semibold mb-4 text-white">Get in touch</h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Ready to discuss your electrical project?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="inline-block bg-[#1E5FA3] text-white px-8 py-3 rounded-brand font-semibold hover:shadow-lg hover:shadow-[#22D3EE]/20 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

function AnimatedImageSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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
  }, []);

  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <section className="py-12 bg-[#F1F5F9]">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div
            ref={ref}
            className={`rounded-brand overflow-hidden shadow-lg transition-all duration-1000 ease-out ${
              isVisible || prefersReducedMotion
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/About/dji_fly_20240321_063702_0006_1710923298144_photo.JPG"
                alt="MJS Electrics Team"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
