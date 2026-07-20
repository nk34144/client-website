import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center py-16 overflow-hidden">
      <div className="luxury-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        <div className="lg:col-span-6 flex flex-col items-start max-w-xl animate-fade-in-up">
          <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold mb-4 block">
            100% Pure Beeswax
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl text-primary leading-[1.15] font-normal mb-6">
            Real candles, poured by hand.
          </h1>
          <p className="font-sans text-base sm:text-lg text-foreground/85 leading-relaxed mb-10">
            We just want to make really good candles. No synthetic junk or fake fragrances—just pure, natural beeswax and real essential oils that make your home smell amazing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {/* Outlined Shop Candles Button */}
            <Link 
              href="/shop" 
              className="inline-flex justify-center items-center px-8 py-4 border border-primary text-primary text-sm tracking-editorial font-medium hover:bg-primary hover:text-background transition-colors duration-300 shadow-luxury-sm focus:outline-none"
            >
              Shop Candles
            </Link>
            <a 
              href="#story" 
              className="inline-flex justify-center items-center px-8 py-4 border border-primary/20 text-primary text-sm tracking-editorial font-medium hover:bg-primary hover:text-background transition-all duration-300 focus:outline-none"
            >
              How We Make Them
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-md aspect-4/5 bg-surface border border-border shadow-luxury-lg overflow-hidden group">
            <Image 
              src="/workshop.png" 
              alt="Pouring hot beeswax into a Nathan Aaron candle jar"
              fill
              sizes="(max-w-768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 text-white pointer-events-none">
              <span className="font-serif text-lg tracking-wide block">The Workshop</span>
              <span className="text-xs font-sans text-white/80 uppercase tracking-widest">South Windsor, CT</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}