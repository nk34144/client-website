"use client";

import { useState } from "react";
import Image from "next/image";

import type { Product } from "@/data/products";
import type { ProductVariant } from "@/types/commerce";
import { AddToCartButton } from "@/components/cart/AddToCartButton";

type ProductDetailClientProps = {
  product: Product;
};

/**
 * Return the default variant for a product. If the product has no variants, return
 * undefined so the caller can handle the edge case safely.
 */
function getDefaultVariant(product: Product): ProductVariant | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  return product.variants.find((variant) => variant.isDefault) ?? product.variants[0];
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  // selectedVariant may be undefined when a product has no variants.
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    () => getDefaultVariant(product)
  );

  // Image fallback: variant image → product image → placeholder.
  const selectedImage =
    selectedVariant?.images?.[0] ??
    // product.images is an array of ProductImage; fall back to its first entry.
    product.images?.[0] ??
    // product.image is a string URL; use it if present.
    (product.image ? { src: product.image, alt: product.name } : undefined);
  const inventory = selectedVariant?.inventory;
  const isOutOfStock = inventory?.status === "out_of_stock";

  return (
    <div className="space-y-6">
      {/* Variant Image (if available) */}
      {selectedImage && (
        <div className="relative aspect-square w-24 h-24 border border-border overflow-hidden bg-muted/20">
          <Image
            src={selectedImage.src}
            alt={selectedImage.alt}
            fill
            sizes="96px"
            className="object-cover"
          />
        </div>
      )}

      {/* Variant Selector (when more than one variant) */}
      {product.variants.length > 1 && selectedVariant && (
        <div className="space-y-2">
          <label
            htmlFor="variant-select"
            className="block text-xs uppercase tracking-wider text-foreground/60"
          >
            Variant
          </label>
          <select
            id="variant-select"
            value={selectedVariant?.id ?? ""}
            onChange={(event) => {
              const variant = product.variants.find(
                (v) => v.id === event.target.value
              );
              if (variant) {
                setSelectedVariant(variant);
              }
            }}
            className="w-full max-w-xs font-sans text-sm text-primary border border-border bg-background px-3 py-2 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            {product.variants.map((variant) => (
              <option key={variant.id} value={variant.id}>
                {variant.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Selected Price */}
      {selectedVariant && (
        <p className="font-serif text-2xl text-primary mb-6">
          ${selectedVariant.price.toFixed(2)}
        </p>
      )}

      {/* SKU */}
      {selectedVariant && (
        <p className="font-sans text-xs uppercase tracking-wider text-foreground/60">
          SKU: {selectedVariant.sku}
        </p>
      )}

      {/* Inventory Status */}
      {inventory && (
        <p className="font-sans text-xs text-foreground/60">
          {inventory.status === "in_stock"
            ? `${inventory.quantityAvailable} in stock`
            : inventory.status === "low_stock"
            ? "Low stock"
            : "Out of stock"}
        </p>
      )}
        {selectedVariant && (
          <AddToCartButton
            product={product}
            variant={selectedVariant}
            className="\
              w-full sm:w-auto\
              px-10\
              py-4\
              mb-12\
              uppercase\
              tracking-widest\
            "
            disabled={isOutOfStock}
          />
        )}
    </div>
  );
}
