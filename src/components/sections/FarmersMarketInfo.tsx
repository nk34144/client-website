import React from "react";
import Image from "next/image";

export default function Market() {
  return (
    <section className="py-24 bg-background border-t border-border">
      <div className="luxury-container grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Friendly, Human-Wrote Copy */}
        <div className="lg:col-span-6 flex flex-col items-start max-w-xl">
          <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold mb-3 block">
            Visit Us In Person
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-primary font-normal leading-tight mb-6">
            Find Us at the Farmers Market
          </h2>
          
          <div className="font-sans text-base text-foreground/80 space-y-6 mb-8 leading-relaxed">
            <p>
              Come say hi in person! We love chatting with our neighbors and letting you smell our entire collection of hand-poured beeswax candles before you pick one out. 
            </p>
            <p>
              You can find us every Saturday morning at our local farmers market. Stop by to check out our different scents, ask any questions about how we make them, or just to support local makers. We&apos;d love to see you!
            </p>
          </div>

          {/* Market Info Box */}
          <div className="w-full bg-surface border border-border p-8 mb-8">
            <h3 className="font-serif text-lg text-primary mb-4">South Windsor Farmers Market</h3>
            <div className="space-y-4 font-sans text-sm text-foreground/75">
              <div className="flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-semibold text-primary">Nevers Park</p>
                  <p>South Windsor, Connecticut</p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>Every Saturday (Seasonal)</p>
              </div>

              <div className="flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p>9:00 AM – 12:00 PM</p>
              </div>
            </div>
          </div>

          {/* Automatic Google Maps Directions Link */}
          <a 
            href="https://www.google.com/maps/search/?api=1&query=South+Windsor+Farmers+Market+Nevers+Park+South+Windsor+CT" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-accent font-semibold hover:text-primary transition-colors duration-300"
          >
            Get Directions 
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Farmers Market Graphic / Image */}
        <div className="lg:col-span-6 relative aspect-4/3 w-full bg-surface border border-border overflow-hidden shadow-luxury-md">
          {/* Note: If you want to use a specific local file here, replace this with your chosen image path */}
          <Image
            src="/workshop.png" 
            alt="Nathan Aaron market stall preparations"
            fill
            sizes="(max-w-768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

      </div>
    </section>
  );
}