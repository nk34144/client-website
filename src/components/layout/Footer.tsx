import React from "react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-background py-16 border-t border-background/10">
      <div className="luxury-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-12">
        
        {/* SECTION 1 — BRAND */}
        <div className="lg:col-span-4 flex flex-col justify-start">
          <span className="font-serif text-2xl tracking-luxury block mb-4">
            Nathan Aaron <span className="text-accent block text-sm uppercase tracking-widest mt-1 font-sans font-semibold">Artisanal Candles</span>
          </span>
          <p className="font-sans text-sm text-background/70 leading-relaxed max-w-sm">
            Purveyors of sustainable luxury, mindfully shaping raw, unbleached premium beeswax into clean-burning, functional art infused with pure botanical distillations.
          </p>
        </div>

        {/* SECTION 2 — NAVIGATION */}
        <div className="lg:col-span-2">
          <h3 className="font-serif text-base font-normal tracking-luxury text-accent uppercase mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 font-sans text-sm" aria-label="Footer direct navigation">
            <li>
              <Link href="#" className="text-background/70 hover:text-background transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent">
                Home
              </Link>
            </li>
            <li>
              <Link href="#featured-products" className="text-background/70 hover:text-background transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent">
                Featured Products
              </Link>
            </li>
            <li>
              <Link href="#story" className="text-background/70 hover:text-background transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="#market" className="text-background/70 hover:text-background transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent">
                Farmers Market
              </Link>
            </li>
            <li>
              <Link href="#contact" className="text-background/70 hover:text-background transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* SECTION 3 — CONTACT */}
        <div className="lg:col-span-3">
          <h3 className="font-serif text-base font-normal tracking-luxury text-accent uppercase mb-4">
            Contact
          </h3>
          <ul className="space-y-4 font-sans text-sm text-background/70" aria-label="Footer contact vectors">
            <li>
              <span className="block text-xs uppercase tracking-wider text-background/50 mb-0.5">Email</span>
              <a 
                href="mailto:nathanaaronartisanal@gmail.com" 
                className="hover:text-background transition-colors duration-200 break-all focus-visible:outline-2 focus-visible:outline-accent"
              >
                nathanaaronartisanal@gmail.com
              </a>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-wider text-background/50 mb-0.5">Phone</span>
              <a 
                href="tel:4138012136" 
                className="hover:text-background transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-accent"
              >
                (413) 801-2136
              </a>
            </li>
          </ul>
        </div>

        {/* SECTION 4 — VISIT US */}
        <div className="lg:col-span-3">
          <h3 className="font-serif text-base font-normal tracking-luxury text-accent uppercase mb-4">
            Visit Us
          </h3>
          <address className="not-italic font-sans text-sm text-background/70 space-y-3">
            <div>
              <span className="block font-medium text-background">South Windsor Farmers Market</span>
              <span className="block text-background/60">Nevers Park</span>
              <span className="block text-background/60">South Windsor, Connecticut</span>
            </div>
            <div>
              <span className="block font-medium text-background">Saturdays</span>
              <span className="block text-background/60">9:00 AM – 12:00 PM</span>
            </div>
          </address>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-background/10 pt-8">
        <div className="luxury-container flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-sans text-background/50">
          <p className="text-center sm:text-left">
            &copy; {currentYear} Nathan Aaron Artisanal Candles. All Rights Reserved.
          </p>
          <span className="uppercase tracking-widest text-background/40 font-medium">
            Handcrafted in Connecticut
          </span>
        </div>
      </div>
    </footer>
  );
}