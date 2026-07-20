import React from "react";
import ProductGrid from "../../components/products/ProductGrid";
import { mockProducts } from "../../data/products";

export const metadata = {
  title: "Shop Candles | Nathan Aaron",
  description: "Browse our collection of real, hand-poured beeswax candles.",
};

export default function ShopPage() {
  return (
    <div className="flex flex-col flex-1 bg-background pt-24 pb-32">
      
      {/* Shop Header */}
      <header className="luxury-container mb-16 text-center max-w-3xl mx-auto">
        <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold block mb-4">
          The Workshop
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-primary font-normal leading-tight mb-6">
          Our Candles
        </h1>
        <div className="w-16 h-0.5 bg-accent mx-auto mb-8" aria-hidden="true" />
        <p className="font-sans text-base sm:text-lg text-foreground/80 leading-relaxed">
          Check out our current lineup. Every single candle is hand-poured right here in Connecticut using 100% pure beeswax and real essential oils. No shortcuts.
        </p>
      </header>

      {/* Main Product Grid */}
      <section className="luxury-container">
        <ProductGrid products={mockProducts} />
      </section>

    </div>
  );
}