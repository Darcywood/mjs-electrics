import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function CommercialElectrical() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Commercial Electrical</h1>
          <p className="text-xl text-white opacity-90">Professional electrical services for commercial properties across Melbourne</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Image */}
            <div className="relative mb-12 rounded-brand aspect-video overflow-hidden">
              <Image
                src="/comercial/1.png"
                alt="Commercial electrical services"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>

            {/* Service Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-semibold text-[#0B3C5D] mb-6">What is Commercial Electrical?</h2>
              <p className="text-xl text-[#64748B] mb-6">
                Commercial electrical services cover electrical work for businesses, schools, sporting facilities, 
                car parks, government buildings and commercial properties. We provide end-to-end electrical solutions 
                from initial design through installation, maintenance and ongoing support.
              </p>
              
              <p className="text-lg text-[#64748B] mb-6">
                Our commercial electrical team understands the unique requirements of commercial projects, including 
                compliance with building codes, energy efficiency standards, and the need for minimal disruption to 
                business operations. We work closely with project managers, builders and facility managers to deliver 
                reliable electrical systems.
              </p>
            </div>

            {/* Services List */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-6">Our Commercial Electrical Services</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Schools & Educational Facilities</h4>
                  <p className="text-[#64748B] text-sm">
                    Electrical design, installation and maintenance for schools, universities and educational buildings. 
                    Including lighting, power distribution, data infrastructure and safety systems.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Sporting Facilities</h4>
                  <p className="text-[#64748B] text-sm">
                    Electrical services for sports clubs, stadiums, training facilities and outdoor sporting venues. 
                    Floodlighting, power for equipment and facilities management systems.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Car Parks & Parking Facilities</h4>
                  <p className="text-[#64748B] text-sm">
                    Lighting, power distribution, security systems and EV charging infrastructure for car parks 
                    and parking facilities. Design and installation for new and existing structures.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Government Buildings</h4>
                  <p className="text-[#64748B] text-sm">
                    Electrical services for government facilities, council buildings and public infrastructure. 
                    Compliance-focused installations with comprehensive documentation and reporting.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Commercial Properties</h4>
                  <p className="text-[#64748B] text-sm">
                    Electrical fitouts, upgrades and maintenance for offices, retail spaces, warehouses and 
                    commercial buildings. Power distribution, lighting and building management systems.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Design & Installation</h4>
                  <p className="text-[#64748B] text-sm">
                    Complete electrical design and installation services. From initial planning and documentation 
                    through to installation, testing and handover.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-[#F1F5F9] p-8 rounded-brand mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">Why Choose MJS Electrics for Commercial Work?</h3>
              <ul className="space-y-3 text-[#64748B]">
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Trusted for schools, sporting facilities and government buildings across Melbourne</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Experienced in managing large-scale commercial projects</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Structured project management with clear communication</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>All work compliant with Australian Standards and building codes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Minimal disruption to business operations during installation</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center pt-8">
              <p className="text-lg text-[#64748B] mb-6">
                Ready to discuss your commercial electrical project?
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
