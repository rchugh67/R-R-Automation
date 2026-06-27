import { Hero } from "../components/Hero";
import { Services } from "../components/Services";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Testimonials } from "../components/Testimonials";
import { SparePartsPreview } from "../components/SparePartsPreview";
import { ContactCTA } from "../components/ContactCTA";
import { SeoContent } from "../components/SeoContent";
import { SEOHead } from "../components/SEOHead";
import { PAGE_SEO } from "../lib/seo";

export function HomePage() {
  return (
    <>
      <SEOHead page={PAGE_SEO.home} />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <SparePartsPreview />
      <ContactCTA />
      <SeoContent />
    </>
  );
}
