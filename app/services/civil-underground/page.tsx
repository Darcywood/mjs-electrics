import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function CivilUndergroundElectrical() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Civil & Underground Electrical</h1>
          <p className="text-xl text-white opacity-90">Underground electrical works for civil projects and infrastructure across Melbourne</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Image */}
            <div className="relative mb-12 rounded-brand aspect-video overflow-hidden">
              <Image
                src="/comercial/4.png"
                alt="Civil and underground electrical services"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>

            {/* Service Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-semibold text-[#0B3C5D] mb-6">What is Civil & Underground Electrical?</h2>
              <p className="text-xl text-[#64748B] mb-6">
                Civil and underground electrical works involve installing electrical infrastructure below ground level 
                for civil projects, infrastructure developments and large-scale projects. This includes underground 
                power distribution, street lighting, traffic management systems and electrical services for major developments.
              </p>
              
              <p className="text-lg text-[#64748B] mb-6">
                Our team provides underground electrical installation for new developments, infrastructure projects 
                and civil works. We work with civil contractors, developers and project managers to deliver 
                underground electrical systems that meet project requirements and comply with all regulations.
              </p>
            </div>

            {/* Services List */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-6">Our Civil & Underground Electrical Services</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Underground Power Distribution</h4>
                  <p className="text-[#64748B] text-sm">
                    Installing underground power cables and distribution systems for new developments, 
                    subdivisions and infrastructure projects. High and low voltage underground installations.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Street Lighting</h4>
                  <p className="text-[#64748B] text-sm">
                    Underground electrical works for street lighting installations. Power supply, 
                    control systems and LED lighting upgrades for roads and public spaces.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Traffic Management Systems</h4>
                  <p className="text-[#64748B] text-sm">
                    Underground electrical infrastructure for traffic lights, signage and traffic 
                    management systems. Power supply and control systems for road infrastructure.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Large-Scale Developments</h4>
                  <p className="text-[#64748B] text-sm">
                    Underground electrical services for residential subdivisions, commercial 
                    developments and industrial estates. Complete underground infrastructure.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Infrastructure Projects</h4>
                  <p className="text-[#64748B] text-sm">
                    Underground electrical works for major infrastructure projects including 
                    roads, bridges, tunnels and public facilities. Coordination with civil contractors.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Cable Laying & Installation</h4>
                  <p className="text-[#64748B] text-sm">
                    Professional cable laying and installation for underground electrical systems. 
                    Proper trenching, cable protection and installation to specifications.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-[#F1F5F9] p-8 rounded-brand mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">Why Choose MJS Electrics for Civil & Underground Work?</h3>
              <ul className="space-y-3 text-[#64748B]">
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Experienced in large-scale civil and infrastructure projects</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Coordination with civil contractors and project managers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>All work compliant with civil engineering and electrical standards</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Proper documentation and as-built drawings</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Quality workmanship for long-term reliability</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center pt-8">
              <p className="text-lg text-[#64748B] mb-6">
                Need underground electrical services for your project?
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
