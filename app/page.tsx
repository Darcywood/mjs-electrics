import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import AnimatedCapability from '@/components/AnimatedCapability';
import AnimatedServiceCard from '@/components/AnimatedServiceCard';
import PhotoSlideshow from '@/components/PhotoSlideshow';
import MjsScrollSequence from '@/components/MjsScrollSequence';

export default function Home() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-white text-[#0B3C5D] pt-20 pb-8 md:pt-28 md:pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-6xl font-display font-semibold mb-6 text-[#0B3C5D] leading-tight">
              Professional Electrical Services Across Melbourne
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-[#64748B]">
              Commercial, residential and industrial electrical services backed by over 30 years of experience.
              From new installations to maintenance contracting and urgent repairs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link 
                href="/contact" 
                className="bg-[#1E5FA3] text-white px-8 py-4 rounded-brand font-semibold hover:shadow-lg hover:shadow-[#22D3EE]/20 transition text-center text-lg"
              >
                Get a Quote
              </Link>
            </div>
            <p className="text-base text-[#64748B]">
              Trusted for schools, sporting facilities, car parks and government buildings across Melbourne.
            </p>
          </div>
        </div>
      </section>

      {/* Scroll Sequence Animation Section */}
      <MjsScrollSequence />

      {/* Photo Slideshow Section */}
      <PhotoSlideshow />

      {/* Our Capabilities */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-4">Our Capabilities</h2>
            <p className="text-xl text-[#64748B]">
              End-to-end electrical services for projects of all sizes.
              We manage everything from planning and design through to installation, maintenance and long-term support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedCapability
              number="01"
              title="Electrical Design & Planning"
              description="We provide expert electrical design and planning for new builds, renovations and infrastructure projects. All designs are practical, compliant, and tailored to the needs of each site."
              delay={0}
            />

            <AnimatedCapability
              number="02"
              title="Project Management & Installation"
              description="Our team delivers safe, efficient installations with clear communication and structured project management. Quality workmanship, on-site coordination, and transparent progress throughout every stage."
              delay={150}
            />

            <AnimatedCapability
              number="03"
              title="Maintenance & Electrical Solutions"
              description="With over 30 years of maintenance contracting experience, we keep homes, businesses and facilities powered, compliant and running reliably long after installation."
              delay={300}
            />
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-[#F1F5F9]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-4">Custom Electrical Solutions</h2>
            <p className="text-xl text-[#64748B]">
              End-to-end electrical services for commercial, residential and industrial clients across Melbourne.
            </p>
          </div>

          <div className="relative w-full max-w-4xl mx-auto aspect-video mb-12 rounded-brand overflow-hidden">
            <Image
              src="/bulk/Untitled design-9.png"
              alt="Professional electrical switchroom and communications infrastructure"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <AnimatedServiceCard
              title="Residential Electrical"
              description="Complete electrical services for homes, including new builds, renovations, rewiring, switchboard upgrades, lighting, and fault finding."
              href="/services/residential"
              delay={0}
            />

            <AnimatedServiceCard
              title="Commercial Electrical"
              description="Professional electrical services for schools, sporting facilities, car parks, government buildings and commercial properties. Design, installation, maintenance and repairs."
              href="/services/commercial"
              delay={100}
            />

            <AnimatedServiceCard
              title="Maintenance & Repairs"
              description="Fault finding, preventative maintenance and electrical repairs for residential, commercial and industrial sites."
              href="/services/maintenance"
              delay={200}
            />

            <AnimatedServiceCard
              title="Data, Fibre & Communications"
              description="Installation and repair of data cabling, fibre optic systems and coaxial (TV) services for homes and businesses."
              href="/services/data-fibre"
              delay={300}
            />

            <div className="sm:col-span-2">
              <AnimatedServiceCard
                title="Civil & Underground Electrical"
                description="Underground electrical works for civil projects, infrastructure and large-scale developments."
                href="/services/civil-underground"
                delay={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0B3C5D] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-semibold mb-4 text-white">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Contact us today for a quote on your electrical project
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="bg-[#1E5FA3] text-white px-8 py-3 rounded-brand font-semibold hover:shadow-lg hover:shadow-[#22D3EE]/20 transition inline-block"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
