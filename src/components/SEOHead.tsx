import { useEffect } from "react";
import {
  PageSEO,
  getCanonicalUrl,
  buildLocalBusinessSchema,
  SEO_FAQ,
} from "../lib/seo";
import { SEO_CONFIG } from "../data/constants";

interface SEOHeadProps {
  page: PageSEO;
  noindex?: boolean;
}

function upsertMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

function buildFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SEO_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SEO_CONFIG.title,
    url: SEO_CONFIG.siteUrl,
    description: SEO_CONFIG.description,
    inLanguage: SEO_CONFIG.language,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SEO_CONFIG.siteUrl}/spare-parts?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function SEOHead({ page, noindex = false }: SEOHeadProps) {
  useEffect(() => {
    const canonical = getCanonicalUrl(page.path);
    const robots = noindex ? "noindex, nofollow" : SEO_CONFIG.robots;

    document.title = page.title;
    document.documentElement.lang = SEO_CONFIG.language;

    upsertMeta("description", page.description);
    upsertMeta("keywords", page.keywords);
    upsertMeta("author", SEO_CONFIG.author);
    upsertMeta("robots", robots);
    upsertMeta("googlebot", robots);
    upsertMeta("bingbot", robots);
    upsertMeta("rating", "general");
    upsertMeta("revisit-after", "3 days");
    upsertMeta("distribution", "global");
    upsertMeta("coverage", "Worldwide");
    upsertMeta("target", "all");
    upsertMeta("HandheldFriendly", "True");
    upsertMeta("MobileOptimized", "320");
    upsertMeta("format-detection", "telephone=yes");
    upsertMeta("theme-color", SEO_CONFIG.themeColor);

    upsertMeta("geo.region", "IN-HR");
    upsertMeta("geo.placename", "Faridabad, Haryana, India");
    upsertMeta("geo.position", "28.4089;77.3178");
    upsertMeta("ICBM", "28.4089, 77.3178");
    upsertMeta("DC.title", page.title);
    upsertMeta("DC.subject", page.keywords.slice(0, 200));
    upsertMeta("DC.language", SEO_CONFIG.language);

    upsertMeta("og:title", page.title, "property");
    upsertMeta("og:description", page.description, "property");
    upsertMeta("og:type", page.ogType ?? "website", "property");
    upsertMeta("og:url", canonical, "property");
    upsertMeta("og:site_name", "R&R Automation", "property");
    upsertMeta("og:locale", "en_IN", "property");
    upsertMeta("og:image", `${SEO_CONFIG.siteUrl}${SEO_CONFIG.ogImage}`, "property");
    upsertMeta("og:image:alt", "R&R Automation - Printing Press Repair India", "property");

    upsertMeta("twitter:card", "summary_large_image");
    upsertMeta("twitter:title", page.title);
    upsertMeta("twitter:description", page.description);
    upsertMeta("twitter:image", `${SEO_CONFIG.siteUrl}${SEO_CONFIG.ogImage}`);

    upsertLink("canonical", canonical);
    upsertLink("alternate", canonical);

    upsertJsonLd("schema-local-business", buildLocalBusinessSchema());
    upsertJsonLd("schema-website", buildWebSiteSchema());

    if (page.path === "/") {
      upsertJsonLd("schema-faq", buildFaqSchema());
    } else {
      document.getElementById("schema-faq")?.remove();
    }
  }, [page, noindex]);

  return null;
}
