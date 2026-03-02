import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function ResidentialElectrical() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Residential Electrical</h1>
          <p className="text-xl text-white opacity-90">Complete electrical services for homes across Melbourne</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Image */}
            <div className="relative mb-12 rounded-brand aspect-video overflow-hidden">
              <Image
                src="/comercial/2.png"
                alt="Residential electrical services"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>

            {/* Service Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-semibold text-[#0B3C5D] mb-6">What is Residential Electrical?</h2>
              <p className="text-xl text-[#64748B] mb-6">
                Residential electrical services cover all electrical work needed for homes, from new builds and renovations 
                to upgrades, repairs and ongoing maintenance. Our team provides safe, compliant electrical solutions 
                tailored to your home's specific needs.
              </p>
              
              <p className="text-lg text-[#64748B] mb-6">
                Whether you're building a new home, renovating an existing property, or need repairs and upgrades, 
                we handle everything from initial design through to installation and testing. All work is completed 
                to Australian Standards and local building regulations.
              </p>
            </div>

            {/* Services List */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-6">Our Residential Electrical Services</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">New Builds & Renovations</h4>
                  <p className="text-[#64748B] text-sm">
                    Complete electrical installation for new homes and major renovations. 
                    From design and planning to final testing and certification.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Rewiring</h4>
                  <p className="text-[#64748B] text-sm">
                    Full or partial rewiring for older homes. Upgrading outdated electrical systems 
                    to meet modern safety standards and power requirements.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Switchboard Upgrades</h4>
                  <p className="text-[#64748B] text-sm">
                    Upgrading old fuse boxes to modern safety switchboards. Improving safety 
                    and capacity for your home's electrical needs.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Lighting Installation</h4>
                  <p className="text-[#64748B] text-sm">
                    Indoor and outdoor lighting design and installation. LED upgrades, 
                    downlights, feature lighting and smart lighting systems.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Fault Finding & Repairs</h4>
                  <p className="text-[#64748B] text-sm">
                    Diagnosing and fixing electrical faults, power outages, 
                    and safety issues. Fast response for urgent repairs.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Power Points & Switches</h4>
                  <p className="text-[#64748B] text-sm">
                    Installing new power points, USB outlets, light switches and dimmers. 
                    Upgrading existing outlets for safety and convenience.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-[#F1F5F9] p-8 rounded-brand mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">Why Choose MJS Electrics for Residential Work?</h3>
              <ul className="space-y-3 text-[#64748B]">
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Over 40 years of electrical experience in Melbourne</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Fully licensed and insured electricians</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>All work compliant with Australian Standards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Clear communication and transparent pricing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Quality workmanship with attention to detail</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center pt-8">
              <p className="text-lg text-[#64748B] mb-6">
                Ready to discuss your residential electrical project?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/contact" 
                  className="inline-block bg-[#1E5FA3] text-white px-8 py-3 rounded-brand font-semibold hover:shadow-lg hover:shadow-[#22D3EE]/20 transition"
                >
                  Get a Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
