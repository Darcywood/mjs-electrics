import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function DataFibreCommunications() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Data, Fibre & Communications</h1>
          <p className="text-xl text-white opacity-90">Data cabling, fibre optic and communications installation across Melbourne</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Image */}
            <div className="relative mb-12 rounded-brand aspect-video overflow-hidden">
              <Image
                src="/comercial/5.png"
                alt="Data, fibre and communications services"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>

            {/* Service Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-semibold text-[#0B3C5D] mb-6">What is Data, Fibre & Communications?</h2>
              <p className="text-xl text-[#64748B] mb-6">
                Data, fibre and communications services cover the installation and repair of data cabling, 
                fibre optic systems and coaxial (TV) services for homes and businesses. We provide structured 
                cabling solutions for reliable network connectivity and communications infrastructure.
              </p>
              
              <p className="text-lg text-[#64748B] mb-6">
                Whether you need data cabling for a new office fitout, fibre optic installation for high-speed 
                internet, or TV and communications wiring for a home or business, our team provides professional 
                installation and repair services. All work is completed to industry standards with proper testing 
                and certification.
              </p>
            </div>

            {/* Services List */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-6">Our Data, Fibre & Communications Services</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Data Cabling</h4>
                  <p className="text-[#64748B] text-sm">
                    Structured data cabling installation for offices, commercial buildings and homes. 
                    Cat5e, Cat6 and Cat6a cabling for network infrastructure and internet connectivity.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Fibre Optic Systems</h4>
                  <p className="text-[#64748B] text-sm">
                    Fibre optic cable installation and repair for high-speed internet and data transmission. 
                    Single-mode and multi-mode fibre installations for homes and businesses.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Coaxial (TV) Services</h4>
                  <p className="text-[#64748B] text-sm">
                    Coaxial cable installation and repair for TV, satellite and cable services. 
                    Antenna installation, distribution systems and signal amplification.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Network Infrastructure</h4>
                  <p className="text-[#64748B] text-sm">
                    Complete network infrastructure installation including data points, patch panels, 
                    network cabinets and structured cabling systems for commercial buildings.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Fault Finding & Repairs</h4>
                  <p className="text-[#64748B] text-sm">
                    Diagnosing and repairing faults in data, fibre and communications cabling. 
                    Testing connectivity, signal strength and identifying damaged cables.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Testing & Certification</h4>
                  <p className="text-[#64748B] text-sm">
                    Cable testing and certification to ensure proper installation and performance. 
                    Documentation and certification reports for all installations.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-[#F1F5F9] p-8 rounded-brand mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">Why Choose MJS Electrics for Data & Communications?</h3>
              <ul className="space-y-3 text-[#64748B]">
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Experienced in data cabling and fibre optic installations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>All work completed to industry standards and specifications</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Proper testing and certification for all installations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Residential and commercial data cabling experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Fault finding and repair services for existing installations</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center pt-8">
              <p className="text-lg text-[#64748B] mb-6">
                Need data cabling or communications installation?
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
