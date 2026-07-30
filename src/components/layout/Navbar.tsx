"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close with Escape key
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header
      ref={navbarRef}
      className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
    >
      <div className="luxury-container flex items-center justify-between h-20">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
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

          <Link
            href="/"
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Home
          </Link>

          <Link
            href="/shop"
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Shop
          </Link>

          <Link
            href="/#story"
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Our Story
          </Link>

          <Link
            href="/#contact"
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Contact
          </Link>

        </nav>


        {/* Desktop Button */}
        <div className="hidden md:flex items-center">
          <Link
            href="/shop"
            className="inline-flex justify-center items-center px-5 py-2.5 bg-primary text-background text-xs tracking-editorial font-medium hover:bg-accent hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-accent"
          >
            Shop Candles
          </Link>
        </div>


        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="md:hidden flex flex-col justify-center items-center gap-1.5 w-10 h-10 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
        >

          <span
            className={`block w-6 h-0.5 bg-primary transition-transform duration-300 ${
              isOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />

          <span
            className={`block w-6 h-0.5 bg-primary transition-opacity duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />

          <span
            className={`block w-6 h-0.5 bg-primary transition-transform duration-300 ${
              isOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />

        </button>

      </div>


      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        className={`md:hidden absolute top-20 left-0 w-full bg-background border-b border-border shadow-lg transition-all duration-300 overflow-hidden ${
          isOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >

        <nav className="flex flex-col px-6 py-6 gap-5">

          <Link
            href="/"
            onClick={closeMenu}
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Home
          </Link>


          <Link
            href="/shop"
            onClick={closeMenu}
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Shop
          </Link>


          <Link
            href="/#story"
            onClick={closeMenu}
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Our Story
          </Link>


          <Link
            href="/#contact"
            onClick={closeMenu}
            className="font-sans text-sm tracking-editorial text-foreground/80 hover:text-accent transition-colors"
          >
            Contact
          </Link>


          <Link
            href="/shop"
            onClick={closeMenu}
            className="mt-2 inline-flex justify-center items-center px-5 py-3 bg-primary text-background text-xs tracking-editorial font-medium hover:bg-accent hover:text-primary transition-colors"
          >
            Shop Candles
          </Link>

        </nav>

      </div>

    </header>
  );
}