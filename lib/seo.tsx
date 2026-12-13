import type { Metadata, Viewport } from "next";
import type { Content } from "@/lib/content/en";
import type { ServicePage } from "@/lib/content/services-en";
import { bundles, type Lang, localPath } from "@/lib/i18n";
import { site } from "@/lib/site";

export const pageUrl = (path: string) => (path === "/" ? `${site.url}/` : `${site.url}${path}`);

const ORG_ID = () => `${site.url}/#organization`;

export const viewport: Viewport = {
  themeColor: "#fbf8f1",
  width: "device-width",
  initialScale: 1,
};

/* ---------- Metadata ---------- */

// Site-wide defaults, set by each language's root layout (the home page uses them as they are).
export function buildMetadata(c: Content): Metadata {
  const image = { url: `/og-${c.lang}.png`, width: 1200, height: 630, alt: c.meta.ogAlt };
  const google = process.env.GOOGLE_SITE_VERIFICATION;
  const bing = process.env.BING_SITE_VERIFICATION;
  return {
    metadataBase: new URL(site.url),
    title: { default: c.meta.title, template: c.meta.titleTemplate },
    description: c.meta.description,
    keywords: c.meta.keywords,
    applicationName: c.brand,
    category: "technology",
    creator: site.name,
    publisher: site.name,
    alternates: { canonical: c.path, languages: { en: "/", ar: "/ar", "x-default": "/" } },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "website",
      url: c.path,
      siteName: c.brand,
      title: c.meta.title,
      description: c.meta.description,
      locale: c.ogLocale,
      alternateLocale: c.lang === "ar" ? ["en_AE"] : ["ar_AE"],
      images: [image],
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description, images: [image] },
    verification: {
      ...(google ? { google } : {}),
      ...(bing ? { other: { "msvalidate.01": bing } } : {}),
    },
  };
}

// Any inner page: its own title, description, canonical and language alternates.
export function pageMetadata(
  lang: Lang,
  path: string, // language-neutral path, e.g. "/services/crm-development-dubai"
  opts: { title: string; description: string; keywords?: string[]; noindex?: boolean },
): Metadata {
  const c = bundles[lang].c;
  const url = localPath(lang, path);
  const image = { url: `/og-${lang}.png`, width: 1200, height: 630, alt: c.meta.ogAlt };
  return {
    title: { absolute: opts.title },
    description: opts.description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: {
      canonical: url,
      languages: { en: localPath("en", path), ar: localPath("ar", path), "x-default": localPath("en", path) },
    },
    openGraph: {
      type: "website",
      url,
      siteName: c.brand,
      title: opts.title,
      description: opts.description,
      locale: c.ogLocale,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/* ---------- Structured data ---------- */

function orgNode(c: Content) {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID(),
    name: site.name,
    alternateName: site.nameAr,
    url: `${site.url}/`,
    logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 512, height: 512 },
    image: `${site.url}/og-en.png`,
    email: site.email,
    telephone: `+${site.whatsapp}`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${site.whatsapp}`,
      email: site.email,
      contactType: "sales",
      areaServed: "AE",
      availableLanguage: ["Arabic", "English"],
    },
    description: c.meta.description,
    slogan: c.hero.seoLead,
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressRegion: "Dubai", addressCountry: "AE" },
    areaServed: [{ "@type": "Country", name: "United Arab Emirates" }, ...c.about.areas.map((name) => ({ "@type": "City", name }))],
    knowsLanguage: ["ar", "en"],
    knowsAbout: c.meta.serviceTypes,
    priceRange: "$$",
  };
}

const websiteNode = () => ({
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  alternateName: site.nameAr,
  inLanguage: ["en", "ar"],
  publisher: { "@id": ORG_ID() },
});

const faqNode = (url: string, lang: string, items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  inLanguage: lang,
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

function Ld({ graph }: { graph: unknown[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

// Home page: the business with every service, the website, the page and its FAQ.
export function JsonLd({ c }: { c: Content }) {
  const lang = c.lang as Lang;
  const url = pageUrl(c.path);
  const pages = bundles[lang].services;
  const org = {
    ...orgNode(c),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: c.services.title,
      itemListElement: c.services.groups.map((g) => ({
        "@type": "OfferCatalog",
        name: g.label,
        itemListElement: g.items.map((s) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: s.title,
            description: s.short,
            provider: { "@id": ORG_ID() },
            areaServed: { "@type": "Country", name: "United Arab Emirates" },
            availableLanguage: ["ar", "en"],
          },
        })),
      })),
    },
  };
  const graph = [
    org,
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: c.meta.title,
      description: c.meta.description,
      inLanguage: c.lang,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": ORG_ID() },
      primaryImageOfPage: { "@type": "ImageObject", url: `${site.url}/og-${c.lang}.png` },
      hasPart: pages.map((p) => ({ "@type": "WebPage", name: p.h1, url: pageUrl(localPath(lang, `/services/${p.slug}`)) })),
    },
    faqNode(url, c.lang, c.faq.items),
  ];
  return <Ld graph={graph} />;
}

// Service page: the service itself, breadcrumbs and its FAQ.
export function ServiceJsonLd({ lang, page }: { lang: Lang; page: ServicePage }) {
  const { c, sui } = bundles[lang];
  const url = pageUrl(localPath(lang, `/services/${page.slug}`));
  const graph = [
    orgNode(c),
    websiteNode(),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      inLanguage: lang,
      isPartOf: { "@id": `${site.url}/#website` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      mainEntity: { "@id": `${url}#service` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: page.h1,
      serviceType: page.short,
      description: page.metaDescription,
      provider: { "@id": ORG_ID() },
      areaServed: [{ "@type": "Country", name: "United Arab Emirates" }, ...c.about.areas.map((name) => ({ "@type": "City", name }))],
      availableLanguage: ["ar", "en"],
      url,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: sui.deliverablesTitle,
        itemListElement: page.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: sui.home, item: pageUrl(localPath(lang, "/")) },
        { "@type": "ListItem", position: 2, name: sui.services, item: `${pageUrl(localPath(lang, "/"))}#services` },
        { "@type": "ListItem", position: 3, name: page.short, item: url },
      ],
    },
    faqNode(url, lang, page.faqs),
  ];
  return <Ld graph={graph} />;
}
