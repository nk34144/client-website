import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { mockProducts } from "../../../data/products";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found | Nathan Aaron",
    };
  }

  return {
    title: `${product.name} | Nathan Aaron`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground py-16 sm:py-24">
      <div className="luxury-container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-xs font-sans uppercase tracking-widest text-foreground/60">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/shop" className="hover:text-primary transition-colors">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-primary font-medium">{product.name}</li>
          </ol>
        </nav>

        {/* Product Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Main Product Image */}
          <div className="lg:col-span-6 w-full">
            <div className="relative aspect-4/5 w-full bg-surface border border-border shadow-luxury-lg overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Product Info Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            
            <span className="text-xs font-sans tracking-luxury uppercase text-accent font-semibold mb-2 block">
              {product.category}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal leading-tight mb-4">
              {product.name}
            </h1>

            <p className="font-serif text-2xl text-primary mb-6">
              ${product.price.toFixed(2)}
            </p>

            {/* Scent Profile Tag */}
            <div className="mb-6 w-full border-y border-border py-3">
              <span className="text-xs font-sans uppercase tracking-wider text-foreground/60 block mb-1">
                Scent Profile
              </span>
              <p className="font-sans text-sm font-medium text-accent">
                {product.scentProfile}
              </p>
            </div>

            {/* Description */}
            <p className="font-sans text-base text-foreground/85 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Add to Cart Placeholder */}
            <button
              type="button"
              className="w-full sm:w-auto px-10 py-4 bg-primary text-background font-sans text-xs uppercase tracking-widest font-semibold hover:bg-accent hover:text-primary transition-colors duration-300 shadow-luxury-md focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 mb-12"
            >
              Add to Cart
            </button>

            {/* Accordion Specifications / Details */}
            <div className="w-full border-t border-border pt-8 space-y-6">
              
              <section aria-labelledby="ingredients-heading">
                <h2 id="ingredients-heading" className="font-serif text-lg text-primary mb-2">
                  Ingredients & Materials
                </h2>
                <p className="font-sans text-sm text-foreground/75 leading-relaxed">
                  100% pure, unbleached beeswax, pure botanical essential oils, and an untreated lead-free cotton wick. Hand-poured in small batches in South Windsor, Connecticut.
                </p>
              </section>

              <section aria-labelledby="burning-heading" className="border-t border-border/60 pt-6">
                <h2 id="burning-heading" className="font-serif text-lg text-primary mb-2">
                  Burning Instructions
                </h2>
                <p className="font-sans text-sm text-foreground/75 leading-relaxed">
                  Trim wick to 1/4 inch before each lighting. On the first burn, allow the wax pool to reach the edges of the vessel (approx. 2–3 hours) to prevent tunneling. Never leave a burning candle unattended.
                </p>
              </section>

              <section aria-labelledby="dimensions-heading" className="border-t border-border/60 pt-6">
                <h2 id="dimensions-heading" className="font-serif text-lg text-primary mb-2">
                  Product Dimensions
                </h2>
                <ul className="font-sans text-sm text-foreground/75 space-y-1">
                  <li><strong className="font-medium text-foreground">Vessel Size:</strong> {product.category}</li>
                  <li><strong className="font-medium text-foreground">Container Type:</strong> Reusable Glass Jar or Travel Tin</li>
                  <li><strong className="font-medium text-foreground">Craftsmanship:</strong> Hand-Poured in Connecticut, USA</li>
                </ul>
              </section>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}