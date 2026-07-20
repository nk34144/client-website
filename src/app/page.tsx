import React from "react";

import Hero from "../components/sections/Hero";
import FeaturedProducts from "../components/sections/FeaturedProducts";
import BrandStory from "../components/sections/BrandStory";
import FarmersMarketInfo from "../components/sections/FarmersMarketInfo";
import ContactSection from "../components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="flex-1 flex flex-col">
      <Hero />
      <FeaturedProducts />
      <BrandStory />
      <FarmersMarketInfo />
      <ContactSection />
    </main>
  );
}