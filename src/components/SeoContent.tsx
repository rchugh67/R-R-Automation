import { Link } from "react-router-dom";
import {
  MACHINE_BRANDS,
  SEO_FAQ,
  SEO_KEYWORD_CLUSTERS,
} from "../lib/seo";
import { BUSINESS_INFO, SERVICE_AREAS } from "../data/constants";

export function SeoContent() {
  return (
    <article className="bg-white border-t border-slate-200" aria-label="Printing press services information">
      {/* Service areas — location keyword cluster */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            Printing Press Repair Service Areas Across India
          </h2>
          <p className="text-slate-600 mb-8 max-w-4xl">
            {BUSINESS_INFO.name} provides expert{" "}
            <strong>offset printing machine repair</strong>,{" "}
            <strong>Heidelberg service</strong>,{" "}
            <strong>Komori maintenance</strong>, and{" "}
            <strong>printing machine spare parts</strong> delivery nationwide.
            Our on-site technicians cover every major printing hub in India with
            same-day and 24/7 emergency response.
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICE_AREAS.map((city) => (
              <span
                key={city}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-700 hover:border-amber-400 hover:text-amber-700 transition-colors"
              >
                Printing Press Repair {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Machine brands */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            All Printing Machine Brands We Service
          </h2>
          <p className="text-slate-600 mb-8 max-w-4xl">
            From single-color sheetfed to multi-unit commercial offset presses, our
            certified engineers repair, install, and supply genuine spare parts for
            every major brand. Whether you need{" "}
            <Link to="/services" className="text-amber-600 hover:underline">
              Heidelberg Speedmaster repair
            </Link>
            , Komori Lithrone service, or Roland 700 maintenance — we have you covered.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {MACHINE_BRANDS.map((brand) => (
              <div
                key={brand}
                className="p-4 bg-slate-50 rounded-lg text-center border border-slate-100"
              >
                <p className="font-semibold text-slate-800">{brand}</p>
                <p className="text-xs text-slate-500 mt-1">{brand} Repair & Parts</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keyword-rich content block */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            India&apos;s Trusted Printing Press Repair & Spare Parts Experts
          </h2>
          <div className="grid md:grid-cols-2 gap-8 text-slate-300 leading-relaxed">
            <div>
              <p className="mb-4">
                Looking for <strong className="text-white">printing press repair near me</strong>?
                R&R Automation is your one-stop solution for{" "}
                <strong className="text-amber-400">offset printing machine repair</strong>,{" "}
                emergency breakdown service, machine relocation, and{" "}
                <Link to="/spare-parts" className="text-amber-400 hover:underline">
                  genuine printing spare parts
                </Link>
                . With 20+ years of hands-on experience, we have repaired over 5,000
                printing machines for commercial printers, packaging units, and
                publication houses across India.
              </p>
              <p>
                Our services include mechanical overhauls, cylinder grinding, roller
                replacement, electrical panel repair, PLC troubleshooting, color
                calibration, and annual maintenance contracts (AMC) for Heidelberg,
                Komori, Roland, Mitsubishi, KBA, and Indian-made offset presses.
              </p>
            </div>
            <div>
              <p className="mb-4">
                Need <strong className="text-white">printing machine spare parts</strong> fast?
                We stock rollers, gears, bearings, blankets, plates, dampening systems,
                ink keys, suction heads, and electronic components with{" "}
                <strong className="text-amber-400">same-day dispatch</strong> to Delhi NCR,
                Mumbai, Chennai, Bangalore, Kolkata, Hyderabad, Pune, and Ahmedabad.
              </p>
              <p>
                We also buy and sell used printing machines — get fair market valuation,
                inspection reports, and hassle-free transactions. Call{" "}
                <a href={`tel:${BUSINESS_INFO.phone}`} className="text-amber-400 hover:underline">
                  {BUSINESS_INFO.phone}
                </a>{" "}
                or WhatsApp for a free quote on repair, parts, or machine deals today.
              </p>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {SEO_KEYWORD_CLUSTERS.map((keyword) => (
              <li
                key={keyword}
                className="text-xs px-2 py-1 bg-slate-800 rounded text-slate-400"
              >
                {keyword}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ — long-tail keyword capture + FAQ schema source */}
      <section className="py-16" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
            Frequently Asked Questions — Printing Press Repair India
          </h2>
          <p className="text-slate-600 mb-8">
            Common questions about offset machine repair, spare parts, and emergency service.
          </p>
          <div className="space-y-4">
            {SEO_FAQ.map((item, index) => (
              <details
                key={index}
                className="group border border-slate-200 rounded-xl p-5 bg-white open:border-amber-300 open:shadow-sm"
              >
                <summary className="font-semibold text-slate-900 cursor-pointer list-none flex justify-between items-center">
                  {item.question}
                  <span className="text-amber-500 text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-slate-600 leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
