import { Phone, Mail, MapPin } from 'lucide-react';
import { Link } from "react-router-dom";
import { BUSINESS_INFO, SERVICE_AREAS, SOCIAL_LINKS } from "../data/constants";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-slate-900 font-bold text-xl">R&R</span>
              </div>
              <div>
                <p className="font-bold text-lg">{BUSINESS_INFO.name}</p>
                <p className="text-amber-400 text-xs">Printing Press Repair India</p>
              </div>
            </div>
            <p className="text-slate-400 mb-4">
              Professional printing press repair, Heidelberg Komori Roland offset machine
              service, installation, and genuine spare parts supply across India. 24/7
              emergency breakdown support.
            </p>
            <div className="flex gap-3">
              <a href={SOCIAL_LINKS.facebook} aria-label="Facebook" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-colors">
                <span className="text-sm font-bold">f</span>
              </a>
              <a href={SOCIAL_LINKS.linkedin} aria-label="LinkedIn" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-colors">
                <span className="text-sm font-bold">in</span>
              </a>
              <a href={SOCIAL_LINKS.twitter} aria-label="Twitter" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-colors">
                <span className="text-sm font-bold">X</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-slate-400 hover:text-amber-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-amber-400 transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/spare-parts" className="text-slate-400 hover:text-amber-400 transition-colors">Spare Parts</Link>
              </li>
              <li>
                <a href="/#faq" className="text-slate-400 hover:text-amber-400 transition-colors">FAQ</a>
              </li>
              <li>
                <a href="/#contact" className="text-slate-400 hover:text-amber-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Printing Press Services</h4>
            <ul className="space-y-2">
              {[
                { label: 'Heidelberg Repair India', href: '/services' },
                { label: 'Offset Machine Service', href: '/services' },
                { label: 'Machine Installation', href: '/services' },
                { label: 'Spare Parts Supply', href: '/spare-parts' },
                { label: 'Buy/Sell Used Machines', href: '/services' },
                { label: 'Emergency 24/7 Repair', href: '/#contact' },
              ].map((service) => (
                <li key={service.label}>
                  <Link to={service.href} className="text-slate-400 hover:text-amber-400 transition-colors">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-slate-400 hover:text-white transition-colors">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400" />
                <a href={`mailto:${BUSINESS_INFO.email}`} className="text-slate-400 hover:text-white transition-colors">
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 mt-0.5" />
                <span className="text-slate-400">
                  {BUSINESS_INFO.address}<br />
                  {BUSINESS_INFO.city} - {BUSINESS_INFO.pincode}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Service area keywords */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h4 className="font-bold text-sm text-slate-400 uppercase tracking-wider mb-4">
            Printing Press Repair Service Areas
          </h4>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
            {SERVICE_AREAS.map((city) => (
              <span key={city}>Offset Machine Repair {city}</span>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. Printing press repair, offset machine service & spare parts India.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}