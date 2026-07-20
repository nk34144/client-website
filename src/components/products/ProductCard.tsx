import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../../data/products";

export default function ProductCard({ product }: { product: Product }) {
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price);

  return (
    <article className="group flex flex-col h-full bg-surface">
      {/* Image Container */}
      <Link href={`/shop/${product.id}`} className="block relative aspect-4/5 w-full overflow-hidden bg-muted/20 mb-6">
        <Image
          src={product.image}
          alt={`Handcrafted ${product.name} candle`}
          fill
          sizes="(max-w-768px) 100vw, (max-w-1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm px-3 py-1 text-[10px] uppercase tracking-widest text-primary border border-border/50">
          {product.category}
        </div>
      </Link>

      {/* Product Details */}
      <div className="flex flex-col grow text-center px-2">
        <Link href={`/shop/${product.id}`} className="focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 outline-none">
          <h3 className="font-serif text-xl text-primary font-normal mb-2 transition-colors group-hover:text-accent">
            {product.name}
          </h3>
        </Link>
        
        {product.scentProfile && (
          <p className="font-sans text-xs uppercase tracking-editorial text-foreground/60 mb-3">
            {product.scentProfile}
          </p>
        )}
        
        <p className="font-sans text-sm text-foreground/80 leading-relaxed mb-6 line-clamp-2 grow">
          {product.description}
        </p>

        <div className="mt-auto flex flex-col items-center gap-4">
          <span className="font-sans text-base text-primary font-medium tracking-wide">
            {formattedPrice}
          </span>
          {/* Static button for now since cart isn't implemented */}
          <Link
            href={`/shop/${product.id}`}
            className="inline-flex justify-center items-center w-full max-w-50 px-6 py-3 bg-surface border border-border text-primary text-xs tracking-editorial font-medium hover:bg-primary hover:text-background transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
