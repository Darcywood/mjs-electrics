import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0B3C5D] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="font-semibold mb-6 text-white text-lg">Navigation</h4>
            <ul className="space-y-3 text-white opacity-80">
              <li>
                <Link href="/about" className="hover:text-[#22D3EE] transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#22D3EE] transition">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#22D3EE] transition">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#22D3EE] transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-white text-lg">Services</h4>
            <ul className="space-y-3 text-white opacity-80">
              <li>
                <Link href="/services/residential" className="hover:text-[#22D3EE] transition">
                  Residential Electrical
                </Link>
              </li>
              <li>
                <Link href="/services/commercial" className="hover:text-[#22D3EE] transition">
                  Commercial Electrical
                </Link>
              </li>
              <li>
                <Link href="/services/maintenance" className="hover:text-[#22D3EE] transition">
                  Maintenance & Repairs
                </Link>
              </li>
              <li>
                <Link href="/services/data-fibre" className="hover:text-[#22D3EE] transition">
                  Data, Fibre & Communications
                </Link>
              </li>
              <li>
                <Link href="/services/civil-underground" className="hover:text-[#22D3EE] transition">
                  Civil & Underground Electrical
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-6 text-white text-lg">Contact</h4>
            <ul className="space-y-3 text-white opacity-80">
              <li>
                <a href="tel:0418338915" className="hover:text-[#22D3EE] transition">
                  0418 338 915
                </a>
              </li>
              <li>
                <a href="tel:0383392229" className="hover:text-[#22D3EE] transition">
                  (03) 8339 2229
                </a>
              </li>
              <li>
                <a href="mailto:info@mjselectrics.com.au" className="hover:text-[#22D3EE] transition">
                  info@mjselectrics.com.au
                </a>
              </li>
              <li className="opacity-80">
                Melbourne & Surrounding Suburbs
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#1E5FA3]/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white opacity-80 text-sm">
              &copy; {new Date().getFullYear()} MJS Electrics. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-white opacity-80 hover:text-[#22D3EE] transition">
                Privacy Policy
              </a>
              <a href="#" className="text-white opacity-80 hover:text-[#22D3EE] transition">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
