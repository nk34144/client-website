import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Story() {
  return (
    <section id="story" className="py-24 bg-background overflow-hidden">
      <div className="luxury-container grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Collage of Actual Candles & Workshop */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-4 h-125">
          <div className="col-span-7 relative h-full bg-surface border border-border overflow-hidden">
            <Image
              src="/rose.png"
              alt="Hand-poured Velvet Rose Beeswax Candle"
              fill
              sizes="(max-w-768px) 100vw, 35vw"
              className="object-cover"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-4 h-full">
            <div className="relative h-1/2 bg-surface border border-border overflow-hidden">
              <Image
                src="/workshop.png"
                alt="Pouring hot beeswax in our workshop"
                fill
                sizes="(max-w-768px) 100vw, 20vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-1/2 bg-surface border border-border overflow-hidden">
              <Image
                src="/orange.png"
                alt="Golden Orange Essential Oil Candle"
                fill
                sizes="(max-w-768px) 100vw, 20vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Human-Wrote Content */}
        <div className="lg:col-span-6 flex flex-col items-start max-w-xl">
          <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold mb-3 block">
            Our Story
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-normal leading-tight mb-6">
            Crafted with Purpose
          </h2>
          
          <div className="font-sans text-base text-foreground/85 space-y-6 mb-8 leading-relaxed">
            <p>
              We started Nathan Aaron with a simple goal: to make candles that are actually good for your home. Most candles you buy are loaded with synthetic wax and fake chemicals that can give you a headache. We wanted something better—so we make ours with nothing but pure, natural beeswax and real essential oils.
            </p>
            <p>
              Every single candle is hand-poured right here in Connecticut. We don&apos;t take shortcuts, and we don&apos;t use fake fragrances. We just want to make really good candles that smell natural and burn clean.
            </p>
          </div>

          <div className="w-full border-t border-border pt-8 space-y-6 mb-8">
            {/* Feature 1 */}
            <div className="flex gap-4">
              <div className="shrink-0 text-accent pt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-11.314l.707.707m11.314 11.314l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-base text-primary mb-1">100% Pure Beeswax</h4>
                <p className="font-sans text-sm text-foreground/75 leading-relaxed">
                  We use natural, unbleached beeswax. It has a subtle, sweet honey scent on its own and burns cleaner and longer than soy or paraffin.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="flex gap-4">
              <div className="shrink-0 text-accent pt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-base text-primary mb-1">Real Essential Oils</h4>
                <p className="font-sans text-sm text-foreground/75 leading-relaxed">
                  No fake, chemical fragrances here. We blend our wax with pure essential oils for scents that smell natural, refreshing, and calming.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="flex gap-4">
              <div className="shrink-0 text-accent pt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11.571V11a4 4 0 118 0v.571c0 1.825.433 3.55 1.203 5.074M12 11c0 .075-.003.15-.01.225m-.021-.114l-.053-.11A13.942 13.942 0 0012 11" />
                </svg>
              </div>
              <div>
                <h4 className="font-serif text-base text-primary mb-1">Poured by Hand</h4>
                <p className="font-sans text-sm text-foreground/75 leading-relaxed">
                  Every single candle is poured right here in Connecticut. We keep our batches small so we can make sure every detail is completely perfect.
                </p>
              </div>
            </div>
          </div>

          <Link 
            href="/shop" 
            className="font-sans text-xs uppercase tracking-widest text-accent font-semibold hover:text-primary transition-colors duration-300"
          >
            View Our Collection &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}