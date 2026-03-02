import Link from 'next/link';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Services() {
  return (
    <>
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-[#0B3C5D] text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-display font-semibold mb-4 text-white">Our Services</h1>
          <p className="text-xl text-white opacity-90">End-to-end electrical services for commercial, residential and industrial clients across Melbourne</p>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-semibold text-[#0B3C5D] mb-4">Custom Electrical Solutions</h2>
            <p className="text-xl text-[#64748B]">
              End-to-end electrical services for commercial, residential and industrial clients across Melbourne.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
            <div className="bg-white border-2 border-[#F1F5F9] p-6 rounded-brand shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">Residential Electrical</h3>
              <p className="text-[#64748B] mb-4">
                Complete electrical services for homes, including new builds, renovations, rewiring,
                switchboard upgrades, lighting, and fault finding.
              </p>
              <Link href="/services/residential" className="text-[#1E5FA3] font-semibold hover:underline">
                Learn more →
              </Link>
            </div>

            <div className="bg-white border-2 border-[#F1F5F9] p-6 rounded-brand shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">Commercial Electrical</h3>
              <p className="text-[#64748B] mb-4">
                Professional electrical services for schools, sporting facilities, car parks,
                government buildings and commercial properties.
                Design, installation, maintenance and repairs.
              </p>
              <Link href="/services/commercial" className="text-[#1E5FA3] font-semibold hover:underline">
                Learn more →
              </Link>
            </div>

            <div className="bg-white border-2 border-[#F1F5F9] p-6 rounded-brand shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">Maintenance & Repairs</h3>
              <p className="text-[#64748B] mb-4">
                Fault finding, preventative maintenance and electrical repairs for residential,
                commercial and industrial sites.
              </p>
              <Link href="/services/maintenance" className="text-[#1E5FA3] font-semibold hover:underline">
                Learn more →
              </Link>
            </div>

            <div className="bg-white border-2 border-[#F1F5F9] p-6 rounded-brand shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">Data, Fibre & Communications</h3>
              <p className="text-[#64748B] mb-4">
                Installation and repair of data cabling, fibre optic systems and coaxial (TV)
                services for homes and businesses.
              </p>
              <Link href="/services/data-fibre" className="text-[#1E5FA3] font-semibold hover:underline">
                Learn more →
              </Link>
            </div>

            <div className="bg-white border-2 border-[#F1F5F9] p-6 rounded-brand shadow-sm hover:shadow-md transition sm:col-span-2">
              <h3 className="text-xl font-semibold mb-3 text-[#0B3C5D]">Civil & Underground Electrical</h3>
              <p className="text-[#64748B] mb-4">
                Underground electrical works for civil projects, infrastructure and
                large-scale developments.
              </p>
              <Link href="/services/civil-underground" className="text-[#1E5FA3] font-semibold hover:underline">
                Learn more →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="py-20 bg-[#0B3C5D] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-semibold mb-4 text-white">Need Electrical Services?</h2>
          <p className="text-xl mb-8 text-white opacity-90">
            Contact us today for a quote on your electrical project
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

      <Footer />
    </>
  );
}
