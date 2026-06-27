import { BUSINESS_INFO, SEO_CONFIG, SERVICE_AREAS, SOCIAL_LINKS } from "../data/constants";

export interface PageSEO {
  title: string;
  description: string;
  keywords: string;
  path: string;
  ogType?: string;
}

export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    title:
      "Printing Press Repair India | Heidelberg Komori Roland Service | R&R Automation",
    description:
      "India's #1 printing press repair & spare parts company. Expert Heidelberg, Komori, Roland, Mitsubishi offset machine repair, installation & 24/7 emergency service. Call R&R Automation now!",
    keywords: SEO_CONFIG.keywords,
    path: "/",
    ogType: "website",
  },
  services: {
    title:
      "Printing Press Services | Offset Machine Repair & Installation | R&R Automation",
    description:
      "Professional printing press services: Heidelberg repair, offset machine maintenance, machine installation, preventive AMC, buy/sell used presses. On-site service across India.",
    keywords:
      "printing press services, offset machine repair service, Heidelberg maintenance, machine installation printing, preventive maintenance printing press, printing machine AMC India",
    path: "/services",
    ogType: "website",
  },
  spareParts: {
    title:
      "Printing Machine Spare Parts India | Heidelberg Komori Roland Parts | R&R Automation",
    description:
      "Buy genuine printing press spare parts online. Rollers, gears, electronics, blankets, plates for Heidelberg, Komori, Roland & all offset machines. Fast delivery across India.",
    keywords:
      "printing machine spare parts, Heidelberg spare parts India, offset press parts, Komori parts supplier, Roland printing parts, printing press rollers, blanket cylinder parts",
    path: "/spare-parts",
    ogType: "website",
  },
};

export const MACHINE_BRANDS = [
  "Heidelberg",
  "Komori",
  "Roland",
  "Mitsubishi",
  "KBA",
  "Manroland",
  "Ryobi",
  "Sakurai",
  "Akiyama",
  "Shinohara",
  "Solna",
  "Polar",
  "Stahl",
  "MBO",
  "Horizon",
];

export const SEO_KEYWORD_CLUSTERS = [
  "printing press repair near me",
  "offset printing machine repair India",
  "Heidelberg Speedmaster repair",
  "Heidelberg GTO service engineer",
  "Komori Lithrone repair",
  "Roland 700 service",
  "emergency printing machine breakdown",
  "24 hour printing press repair",
  "printing machine installation service",
  "used printing machine buyer India",
  "sell offset printing machine",
  "printing press AMC contract",
  "offset machine cylinder grinding",
  "printing press electrical repair",
  "genuine printing spare parts supplier",
];

export const SEO_FAQ = [
  {
    question: "Who is the best printing press repair company in India?",
    answer:
      "R&R Automation is a leading printing press repair company in India with 20+ years of experience servicing Heidelberg, Komori, Roland, and all major offset printing machines. We offer 24/7 emergency repair across Delhi NCR, Mumbai, Chennai, Bangalore, and nationwide.",
  },
  {
    question: "How much does Heidelberg printing machine repair cost in India?",
    answer:
      "Heidelberg repair costs depend on the model (GTO, Speedmaster, Printmaster), issue type, and parts required. R&R Automation provides free on-site diagnosis and transparent quotes with no hidden charges. Call us for same-day repair estimates.",
  },
  {
    question: "Do you provide emergency 24/7 printing press repair service?",
    answer:
      "Yes. R&R Automation offers 24/7 emergency printing press repair across India. Our certified technicians respond within hours for critical breakdowns to minimize production downtime.",
  },
  {
    question: "Where can I buy genuine printing machine spare parts in India?",
    answer:
      "R&R Automation supplies genuine and OEM-compatible spare parts for Heidelberg, Komori, Roland, Mitsubishi, and Indian offset presses. Order online from our spare parts page with nationwide delivery.",
  },
  {
    question: "Which cities do you serve for offset machine repair?",
    answer: `We provide on-site printing press repair in ${SERVICE_AREAS.slice(0, 8).join(", ")}, and all major industrial cities across India.`,
  },
  {
    question: "Can you install and relocate used printing machines?",
    answer:
      "Yes. R&R Automation handles complete machine dismantling, packing, transportation, installation, calibration, and operator training for new and used offset printing presses.",
  },
];

export function getCanonicalUrl(path: string): string {
  const base = SEO_CONFIG.siteUrl.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SEO_CONFIG.siteUrl}/#business`,
    name: BUSINESS_INFO.name,
    description: SEO_CONFIG.description,
    url: SEO_CONFIG.siteUrl,
    telephone: BUSINESS_INFO.phone,
    email: BUSINESS_INFO.email,
    image: `${SEO_CONFIG.siteUrl}${SEO_CONFIG.ogImage}`,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address,
      addressLocality: BUSINESS_INFO.city,
      postalCode: BUSINESS_INFO.pincode,
      addressCountry: BUSINESS_INFO.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4089,
      longitude: 77.3178,
    },
    areaServed: SERVICE_AREAS.map((city) => ({
      "@type": "City",
      name: city,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    sameAs: Object.values(SOCIAL_LINKS).filter(Boolean),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Printing Press Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Heidelberg Machine Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Offset Printing Machine Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Machine Installation & Setup" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Spare Parts Supply" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Preventive Maintenance AMC" } },
      ],
    },
  };
}
