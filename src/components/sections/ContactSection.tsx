import React from "react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-background border-b border-border"
      aria-labelledby="contact-heading"
    >
      <div className="luxury-container max-w-4xl mx-auto text-center">
        
        {/* Section Header */}
        <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold block mb-2">
          Get In Touch
        </span>
        <h2
          id="contact-heading"
          className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal leading-tight mb-6"
        >
          We&apos;re Here to Help
        </h2>
        <div className="w-12 h-0.5 bg-accent mx-auto mb-8" aria-hidden="true" />

        {/* Description */}
        <p className="font-sans text-base text-foreground/85 leading-relaxed max-w-2xl mx-auto mb-12">
          Whether you have questions about our curated artisanal candle collections, wish to discuss custom design layouts for special events, have wholesale inquiries, or want to verify our up-to-date farmers market availability, we welcome your communication. Reach out directly to our studio workspace.
        </p>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* CARD 1: Email */}
          <div className="bg-surface border border-border p-8 rounded-lg shadow-luxury-md flex flex-col items-center transition-colors hover:border-accent">
            <div className="w-10 h-10 text-accent mb-4 flex items-center justify-center" aria-hidden="true">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-primary font-normal mb-2">Email</h3>
            <p className="font-sans text-base text-foreground/80 mb-8 break-all select-all">
              nathanaaronartisanal@gmail.com
            </p>
            <a
              href="mailto:nathanaaronartisanal@gmail.com"
              className="mt-auto inline-flex justify-center items-center w-full px-6 py-4 bg-primary text-background text-sm tracking-editorial font-medium hover:bg-accent hover:text-primary transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              Send Email
            </a>
          </div>

          {/* CARD 2: Phone */}
          <div className="bg-surface border border-border p-8 rounded-lg shadow-luxury-md flex flex-col items-center transition-colors hover:border-accent">
            <div className="w-10 h-10 text-accent mb-4 flex items-center justify-center" aria-hidden="true">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 11.25 15 11.25h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.387a12.035 12.035 0 01-7.108-7.108c-.155-.44.011-.926.387-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-primary font-normal mb-2">Phone</h3>
            <p className="font-sans text-base text-foreground/80 mb-8 select-all">
              (413) 801-2136
            </p>
            <a
              href="tel:4138012136"
              className="mt-auto inline-flex justify-center items-center w-full px-6 py-4 bg-primary text-background text-sm tracking-editorial font-medium hover:bg-accent hover:text-primary transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              Call Now
            </a>
          </div>

        </div>

        {/* Optional Operational Response Notice */}
        <p className="text-sm font-sans text-foreground/60 mt-12">
          We typically respond within one business day.
        </p>

      </div>
    </section>
  );
}