import type { Metadata } from "next";
import { openingHoursSpecification, site } from "@/content/site";

const businessId = `${site.url}#business`;

const defaultKeywords = [
  "shop tires online", "battery installation",
  "GA5 Tire and Battery",
];

type PageMetadataInput = {
  title?: string;
  description?: string;
  path?: string;
  keywords?: string[];
};

export function createPageMetadata({
  title,
  description,
  path = "",
  keywords,
}: PageMetadataInput): Metadata {
  const pageTitle = title ? `${title} | ${site.name}` : site.name;
  const pageDescription = description ?? site.description;
  const url = `${site.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: keywords ?? defaultKeywords,
    metadataBase: new URL(site.url),
    alternates: { canonical: path || "/" },
    robots: { index: true, follow: true },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
    },
  };
}

export const pageSeo = {
  home: {
    description:
      "Shop tires online, request a battery with installation in eligible areas or find independent tire installers.",
    path: "/",
  },
  shopTires: {
    title: "Shop Tires",
    description:
      "Buy tires from GA5 Tire and Battery Inc. Search by vehicle or size, add a tire to the cart, and check out in the tire search.",
    path: "/shop/tires",
    keywords: [
      ...defaultKeywords,
      "buy tires Detroit",
      "independent tire installers",
      "order tires Metro Detroit",
    ],
  },
  shopBatteries: {
    title: "Shop Batteries",
    description:
      "Request a car battery with mobile installation from GA5 Tire and Battery Inc in The Box around Inkster. We do not charge your credit card until your product ships.",
    path: "/shop/batteries",
    keywords: [
      ...defaultKeywords,
      "buy car battery Detroit",
      "mobile battery installation Detroit",
    ],
  },
  services: {
    title: "Services",
    description:
      "Mobile tire change, flat repair, battery testing and replacement, jump starts, fuel delivery, lockouts, and mounting in The Box around Inkster.",
    path: "/services",
    keywords: [
      ...defaultKeywords,
      "flat tire roadside Detroit",
      "mobile battery replacement",
      "fuel delivery Detroit",
    ],
  },
  pricing: {
    title: "Pricing",
    description:
      "Transparent mobile tire and battery pricing from GA5 Tire and Battery Inc. Free battery installation in The Box, tire install by vehicle class. Manufacturer rebates are listed as separate offers on Deals.",
    path: "/pricing",
    keywords: [
      ...defaultKeywords,
      "mobile tire service cost Detroit",
      "jump start price Detroit",
    ],
  },
  request: {
    title: "Request Service",
    description:
      "Request mobile tire or battery service from GA5 Tire and Battery Inc. We come to you in The Box around Inkster — confirm by phone or text.",
    path: "/request",
    keywords: [
      ...defaultKeywords,
      "request mobile tire service",
      "roadside assistance Detroit",
    ],
  },
  contact: {
    title: "Service Area & Contact",
    description: "Contact GA5 for help with tire orders, delivery and battery installation requests.",
    path: "/contact",
    keywords: [
      ...defaultKeywords,
      "GA5 customer support",
    ],
  },
  availability: {
    title: "Battery Installation Coverage",
    description:
      "Check your ZIP code for mobile battery installation. Tire installation is arranged independently.",
    path: "/availability",
    keywords: [
      ...defaultKeywords,
      "check battery installation availability",
      "ZIP code service area Detroit",
      "The Box ZIP code checker",
    ],
  },
  deals: {
    title: "Deals",
    description: "Browse tire manufacturer rebates and qualifying battery installation offers.",
    path: "/deals",
    keywords: [
      ...defaultKeywords,
      "tire discounts Detroit",
      "tire rebate Detroit",
    ],
  },
  faq: {
    title: "FAQ",
    description:
      "Get help with shipping, independent tire installer searches and mobile battery installation.",
    path: "/faq",
    keywords: [
      ...defaultKeywords,
      "GA5 tire FAQ",
      "independent tire installation",
      "GA5 battery warranty",
    ],
  },
  about: {
    title: "About",
    description:
      "Shop tires online with delivery in the lower 48 states, or request battery installation in eligible areas.",
    path: "/about",
    keywords: [
      ...defaultKeywords,
      "GA5 Tire and Battery Inc",
      "online tire retailer",
    ],
  },
  partners: {
    title: "Installer Partners",
    description:
      "Apply to become a GA5 Tire and Battery Inc installer partner. Short application for mobile install partners in and around The Box.",
    path: "/partners",
    keywords: [
      ...defaultKeywords,
      "tire installer partner Detroit",
      "mobile tire installer application",
    ],
  },
} as const;

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "LocalBusiness"],
    "@id": businessId,
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/opengraph-image.png`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: site.address.mapsHref,
    areaServed: site.serviceArea,
    openingHoursSpecification: openingHoursSpecification.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.dayOfWeek,
      opens: row.opens,
      closes: row.closes,
    })),
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@id": businessId },
    inLanguage: "en-US",
  };
}

export function structuredDataGraph() {
  return [localBusinessJsonLd(), webSiteJsonLd()];
}
