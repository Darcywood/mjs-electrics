import Link from 'next/link';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function MaintenanceRepairs() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Maintenance & Repairs</h1>
          <p className="text-xl text-white opacity-90">Fault finding, preventative maintenance and electrical repairs across Melbourne</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero Image */}
            <div className="relative mb-12 rounded-brand aspect-video overflow-hidden">
              <Image
                src="/comercial/3.png"
                alt="Maintenance and repairs electrical services"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 896px"
                priority
              />
            </div>

            {/* Service Description */}
            <div className="prose prose-lg max-w-none mb-12">
              <h2 className="text-3xl font-semibold text-[#0B3C5D] mb-6">What is Electrical Maintenance & Repairs?</h2>
              <p className="text-xl text-[#64748B] mb-6">
                Electrical maintenance and repair services keep your electrical systems running safely and reliably. 
                We provide fault finding, preventative maintenance programs, and urgent repairs for residential, 
                commercial and industrial sites across Melbourne.
              </p>
              
              <p className="text-lg text-[#64748B] mb-6">
                With over 30 years of maintenance contracting experience, we understand the importance of keeping 
                electrical systems compliant, safe and operational. Our maintenance programs help prevent costly 
                breakdowns and ensure your electrical infrastructure meets safety standards.
              </p>
            </div>

            {/* Services List */}
            <div className="mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-6">Our Maintenance & Repair Services</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Fault Finding</h4>
                  <p className="text-[#64748B] text-sm">
                    Diagnosing electrical faults, power outages and intermittent issues. 
                    Using testing equipment and systematic troubleshooting to identify problems quickly.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Preventative Maintenance</h4>
                  <p className="text-[#64748B] text-sm">
                    Scheduled maintenance programs to keep electrical systems running reliably. 
                    Regular inspections, testing and proactive repairs to prevent breakdowns.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Electrical Repairs</h4>
                  <p className="text-[#64748B] text-sm">
                    Repairing faulty circuits, damaged wiring, broken switches, power points and 
                    other electrical components. Fast response for urgent repairs.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Safety Inspections</h4>
                  <p className="text-[#64748B] text-sm">
                    Electrical safety inspections and testing for homes and businesses. 
                    Identifying hazards and ensuring compliance with safety standards.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Maintenance Contracts</h4>
                  <p className="text-[#64748B] text-sm">
                    Ongoing maintenance contracts for commercial and industrial sites. 
                    Regular scheduled visits with priority response for urgent issues.
                  </p>
                </div>
                
                <div className="bg-[#F1F5F9] p-6 rounded-brand">
                  <h4 className="font-semibold text-[#0B3C5D] mb-3">Emergency Repairs</h4>
                  <p className="text-[#64748B] text-sm">
                    Urgent electrical repairs for power outages, safety concerns and critical faults. 
                    Fast response times to restore power and safety.
                  </p>
                </div>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-[#F1F5F9] p-8 rounded-brand mb-12">
              <h3 className="text-2xl font-semibold text-[#0B3C5D] mb-4">Why Choose MJS Electrics for Maintenance?</h3>
              <ul className="space-y-3 text-[#64748B]">
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Over 30 years of maintenance contracting experience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Preventative maintenance programs reduce costly breakdowns</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Fast response times for urgent repairs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Experienced in residential, commercial and industrial maintenance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#1E5FA3] mr-3">•</span>
                  <span>Comprehensive documentation and reporting</span>
                </li>
              </ul>
            </div>

            {/* CTA */}
            <div className="text-center pt-8">
              <p className="text-lg text-[#64748B] mb-6">
                Need electrical maintenance or repairs?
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
