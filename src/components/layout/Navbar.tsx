import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="luxury-container flex items-center justify-between h-20">
        
        {/* Brand Logo */}
        <Link 
          href="/" 
          className="flex flex-col focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
        >
          <span className="font-serif text-2xl tracking-luxury text-primary leading-none">
            Nathan Aaron
          </span>
          <span className="font-sans text-[10px] uppercase tracking-widest text-accent font-semibold mt-1">
            Artisanal Candles
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors">
            Home
          </Link>
          <Link href="/shop" className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors">
            Shop
          </Link>
          <Link href="/#story" className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors">
            Our Story
          </Link>
          <Link href="/#contact" className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors">
            Contact
          </Link>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <Link 
            href="/shop" 
            className="hidden sm:inline-flex justify-center items-center px-5 py-2.5 bg-primary text-background text-xs tracking-editorial font-medium hover:bg-accent hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-accent"
          >
            Shop Candles
          </Link>
        </div>

      </div>
    </header>
  );
}