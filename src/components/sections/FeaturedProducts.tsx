import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Featured() {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="luxury-container">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold block mb-3">
            Signature Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-normal mb-6">
            Hand-Poured Essentials
          </h2>
          <p className="font-sans text-base text-foreground/85 leading-relaxed">
            We keep things simple. We make our candles in small batches using only 100% pure beeswax and real essential oils. Here are our two classic sizes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Product 1: 2oz Travel Tin */}
          <div className="flex flex-col group">
            <div className="relative aspect-4/5 w-full bg-surface border border-border overflow-hidden mb-6">
              <Image
                src="/orange.png"
                alt="2oz Golden Orange Beeswax Travel Tin"
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
            </div>
            <div className="text-center">
              <h3 className="font-serif text-xl text-primary mb-2">2oz Travel Tin</h3>
              <p className="font-sans text-sm text-foreground/75 leading-relaxed max-w-sm mx-auto mb-6">
                A handy little tin you can take anywhere. Perfect for travel, smaller rooms, or testing out our essential oil scents.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="text-[10px] tracking-wider uppercase bg-surface border border-border px-3 py-1 font-sans text-foreground/70">
                  Hand-Poured
                </span>
                <span className="text-[10px] tracking-wider uppercase bg-surface border border-border px-3 py-1 font-sans text-foreground/70">
                  100% Beeswax
                </span>
                <span className="text-[10px] tracking-wider uppercase bg-surface border border-border px-3 py-1 font-sans text-foreground/70">
                  Essential Oils
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-border/60 pt-4">
                <span className="font-serif text-lg text-primary">$8.00</span>
                <Link
                  href="/shop"
                  className="font-sans text-xs uppercase tracking-widest text-accent font-semibold hover:text-primary transition-colors duration-300"
                >
                  View Product &rarr;
                </Link>
              </div>
            </div>
          </div>

          {/* Product 2: 6oz Glass Jar */}
          <div className="flex flex-col group">
            <div className="relative aspect-4/5 w-full bg-surface border border-border overflow-hidden mb-6">
              <Image
                src="/jasmine.png"
                alt="6oz Jasmine Beeswax Glass Jar"
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-102"
              />
            </div>
            <div className="text-center">
              <h3 className="font-serif text-xl text-primary mb-2">6oz Glass Jar</h3>
              <p className="font-sans text-sm text-foreground/75 leading-relaxed max-w-sm mx-auto mb-6">
                Our signature hand-poured glass jar. Simple, clean, and designed to fill any room with a warm, natural aroma.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="text-[10px] tracking-wider uppercase bg-surface border border-border px-3 py-1 font-sans text-foreground/70">
                  Hand-Poured
                </span>
                <span className="text-[10px] tracking-wider uppercase bg-surface border border-border px-3 py-1 font-sans text-foreground/70">
                  100% Beeswax
                </span>
                <span className="text-[10px] tracking-wider uppercase bg-surface border border-border px-3 py-1 font-sans text-foreground/70">
                  Essential Oils
                </span>
              </div>
              <div className="flex justify-between items-center border-t border-border/60 pt-4">
                <span className="font-serif text-lg text-primary">$12.00</span>
                <Link
                  href="/shop"
                  className="font-sans text-xs uppercase tracking-widest text-accent font-semibold hover:text-primary transition-colors duration-300"
                >
                  View Product &rarr;
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}