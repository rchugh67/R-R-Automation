import { Link } from "react-router-dom";
import { Services } from "../components/Services";
import { ContactCTA } from "../components/ContactCTA";
import { Button } from "../components/ui/button";
import { SEOHead } from "../components/SEOHead";
import { PAGE_SEO } from "../lib/seo";

export function ServicesPage() {
  return (
    <div className="pt-24">
      <SEOHead page={PAGE_SEO.services} />
      <section className="bg-slate-900 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 font-semibold uppercase tracking-wide text-sm">
            Printing Press Services India
          </p>
          <h1 className="text-4xl font-bold mt-2 mb-4">
            Offset Machine Repair, Installation & Maintenance Services
          </h1>
          <p className="text-slate-300 max-w-2xl">
            Expert Heidelberg repair, Komori service, Roland maintenance, machine
            installation, spare parts supply, and 24/7 emergency printing press support
            across India.
          </p>
          <div className="mt-6">
            <Button variant="outline" className="bg-transparent text-white border-white" asChild>
              <Link to="/spare-parts">Need spare parts too?</Link>
            </Button>
          </div>
        </div>
      </section>
      <Services />
      <ContactCTA />
    </div>
  );
}
