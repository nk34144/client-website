import React from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../../data/products";

export default function ProductGrid({ products }: { products: Product[] }) {
  if (!products || products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="font-sans text-foreground/70">
          Our collection is currently being updated. Please check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}