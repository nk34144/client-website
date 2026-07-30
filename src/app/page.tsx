import React from "react";
import type { Metadata } from "next";

import Hero from "../components/sections/Hero";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import BrandStory from "../components/sections/BrandStory";
import FarmersMarketInfo from "../components/sections/FarmersMarketInfo";
import ContactSection from "../components/sections/ContactSection";

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://nathanaaroncandles.com";
}

function OrganizationJsonLd() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Nathan Aaron Artisanal Candles",
    url: siteUrl,
    logo: `${siteUrl}/jasmine.png`,
    sameAs: [],
    address: {
      "@type": "PostalAddress",
      addressLocality: "South Windsor",
      addressRegion: "CT",
      addressCountry: "US",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-413-801-2136",
      contactType: "customer service",
      availableLanguage: "English",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export const metadata: Metadata = {
  title: "Nathan Aaron Artisanal Candles",
  description: "Luxury handcrafted beeswax candles. Pure beeswax, real essential oils, hand-poured in Connecticut.",
  openGraph: {
    title: "Nathan Aaron Artisanal Candles",
    description: "Luxury handcrafted beeswax candles. Pure beeswax, real essential oils, hand-poured in Connecticut.",
    type: "website",
    siteName: "Nathan Aaron Artisanal Candles",
    url: getSiteUrl(),
    images: [
      {
        url: `${getSiteUrl()}/jasmine.png`,
        alt: "Nathan Aaron Artisanal Candles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathan Aaron Artisanal Candles",
    description: "Luxury handcrafted beeswax candles. Pure beeswax, real essential oils, hand-poured in Connecticut.",
    images: [`${getSiteUrl()}/jasmine.png`],
  },
  alternates: {
    canonical: getSiteUrl(),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <main id="main-content" className="flex-1 flex flex-col">
        <Hero />
        <FeaturedProducts />
        <BrandStory />
        <FarmersMarketInfo />
        <ContactSection />
      </main>
    </>
  );
}