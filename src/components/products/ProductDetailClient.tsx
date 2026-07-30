"use client";

import { useState, useCallback, KeyboardEvent, useMemo } from "react";
import Image from "next/image";

import type { Product } from "@/data/products";
import type { ProductVariant } from "@/types/commerce";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { QuantitySelector } from "@/components/cart/QuantitySelector";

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
  // Determine the list of images to use (variant images fallback to product images)
  // Memoize images array to avoid recomputation on each render
  const images = useMemo(() => {
    return selectedVariant?.images?.length ? selectedVariant.images : product.images ?? [];
  }, [selectedVariant, product]);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const inventory = selectedVariant?.inventory;
  const isOutOfStock = inventory?.status === "out_of_stock";

  // Quantity state respecting inventory limits
  const maxQuantity = inventory?.trackInventory ? inventory.quantityAvailable : undefined;
  const [quantity, setQuantity] = useState<number>(1);

  const increase = useCallback(() => {
    setQuantity((prev) => {
      // Explicitly compare against undefined to handle maxQuantity === 0 correctly
      if (maxQuantity !== undefined && prev >= maxQuantity) return prev;
      return prev + 1;
    });
  }, [maxQuantity]);

  const decrease = useCallback(() => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : prev));
  }, []);

  // Keyboard navigation for thumbnails (left/right arrows)
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setSelectedImageIndex((i) => (i + 1) % images.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSelectedImageIndex((i) => (i - 1 + images.length) % images.length);
    }
  };

  // Ensure the displayed image index is always within bounds. If the current
  // selectedImageIndex exceeds the available images (e.g., a variant with fewer
  // images is selected), we clamp it to the last valid index. This avoids a
  // state update inside an effect and eliminates the ESLint warning.
  const displayedImageIndex = Math.min(selectedImageIndex, images.length - 1);
  const selectedImage = images[displayedImageIndex] ?? images[0];

  // Price formatter (USD) – reusable and locale‑aware
  const priceFormatter = useMemo(() => new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }), []);

  return (
    <div className="pb-24 md:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          {selectedImage && (
            <div
              className="group relative aspect-square w-full rounded-xl border border-border bg-muted/20 overflow-hidden shadow-sm"
              aria-label="Product image display"
            >
              <Image
                src={selectedImage.src}
                alt={selectedImage.alt || product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          )}

          {/* Thumbnails */}
          {images.length > 1 && (
            <div
              className="flex space-x-3 overflow-x-auto pt-1 pb-2 focus:outline-none"
              role="listbox"
              aria-label="Image thumbnails"
              tabIndex={0}
              onKeyDown={handleKeyDown}
            >
              {images.map((img, idx) => {
                const isSelected = idx === displayedImageIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`relative min-h-11 min-w-11 h-20 w-20 shrink-0 rounded-lg overflow-hidden border transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${isSelected
                        ? "border-primary ring-2 ring-primary/20 opacity-100 scale-[1.02]"
                        : "border-border opacity-70 hover:opacity-100 hover:border-border/80"
                      }`}
                    onClick={() => setSelectedImageIndex(idx)}
                    aria-label={`Select image ${idx + 1} of ${images.length}`}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt || product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Product Information & Purchase Controls */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-8">
          {/* 1. Header: Product Name & SKU */}
          <div className="space-y-1">
            <h1 className="text-3xl font-serif tracking-tight text-foreground" aria-label="Product name">
              {product.name}
            </h1>
            {selectedVariant?.sku && (
              <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground" aria-label="SKU">
                SKU: {selectedVariant.sku}
              </p>
            )}
          </div>

          {/* 2. Price */}
          {selectedVariant && (
            <div className="border-y border-border/60 py-3.5">
              <p className="font-serif text-2xl font-medium text-primary" aria-label="Price">
                {priceFormatter.format(selectedVariant.price)}
              </p>
            </div>
          )}

          {/* 3. Short Description */}
          {product.description && (
            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground" aria-label="Description">
              {product.description}
            </p>
          )}

          {/* 4. Variant Selection */}
          {product.variants.length > 1 && selectedVariant && (
            <div className="space-y-2 pt-1">
              <label
                htmlFor="variant-select"
                className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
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
                    // Reset image index to first image of the new variant
                    setSelectedImageIndex(0);
                    // Clamp quantity to the new variant's inventory limits, respecting minimum of 1
                    const newMax = variant.inventory?.trackInventory ? variant.inventory.quantityAvailable : undefined;
                    if (newMax !== undefined) {
                      const clamped = Math.min(quantity, Math.max(1, newMax));
                      setQuantity(clamped);
                    }
                    setSelectedVariant(variant);
                  }
                }}
                className="w-full min-h-11 font-sans text-sm text-foreground border border-border bg-background rounded-lg px-3 py-2.5 shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
              >
                {product.variants.map((variant) => (
                  <option key={variant.id} value={variant.id}>
                    {variant.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* 5. Additional Product Attributes */}
          {(product.scentProfile || product.burnTime || product.waxType || product.wickType || product.container || selectedVariant?.weight) && (
            <div className="rounded-xl bg-muted/10 border border-border/80 p-4 space-y-2 text-sm" aria-label="Product attributes">
              {product.scentProfile && (
                <div className="flex justify-between border-b border-border/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-muted-foreground">Scent Profile</span>
                  <span className="font-medium text-foreground">{product.scentProfile}</span>
                </div>
              )}
              {product.burnTime && (
                <div className="flex justify-between border-b border-border/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-muted-foreground">Burn Time</span>
                  <span className="font-medium text-foreground">{product.burnTime}</span>
                </div>
              )}
              {product.waxType && (
                <div className="flex justify-between border-b border-border/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-muted-foreground">Wax Type</span>
                  <span className="font-medium text-foreground">{product.waxType}</span>
                </div>
              )}
              {product.wickType && (
                <div className="flex justify-between border-b border-border/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-muted-foreground">Wick Type</span>
                  <span className="font-medium text-foreground">{product.wickType}</span>
                </div>
              )}
              {product.container && (
                <div className="flex justify-between border-b border-border/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-muted-foreground">Vessel</span>
                  <span className="font-medium text-foreground">{product.container}</span>
                </div>
              )}
              {selectedVariant?.weight && (
                <div className="flex justify-between border-b border-border/40 pb-2 last:border-0 last:pb-0">
                  <span className="text-muted-foreground">Weight</span>
                  <span className="font-medium text-foreground">{selectedVariant.weight}</span>
                </div>
              )}
            </div>
          )}

          {/* 6. Inventory Status */}
          {inventory && (
            <div className="flex items-center space-x-2" aria-label="Inventory status">
              <span className={`inline-block h-2 w-2 rounded-full ${inventory.status === "in_stock"
                  ? "bg-emerald-500"
                  : inventory.status === "low_stock"
                    ? "bg-amber-500"
                    : "bg-destructive"
                }`} />
              <span className="font-sans text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {inventory.status === "in_stock"
                  ? "In Stock"
                  : inventory.status === "low_stock"
                    ? "Low Stock"
                    : "Out of Stock"}
              </span>
            </div>
          )}

          {/* 7 & 8. Purchase Controls (Mobile Sticky + Desktop Native) */}
          {selectedVariant && (
            <div className="space-y-5">
              <div className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-border p-4 shadow-2xl md:static md:bg-transparent md:border-0 md:p-0 md:shadow-none">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <QuantitySelector
                    value={quantity}
                    onDecrease={decrease}
                    onIncrease={increase}
                    disabled={isOutOfStock}
                    className="w-full sm:w-32 min-h-11"
                  />
                  <AddToCartButton
                    product={product}
                    variant={selectedVariant}
                    quantity={quantity}
                    className="w-full flex-1 min-h-11 py-3.5 uppercase tracking-widest transition-opacity duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    disabled={isOutOfStock}
                  />
                </div>
              </div>

              {/* Trust Signals */}
              <div className="pt-3 border-t border-border/60 grid grid-cols-1 gap-2.5 text-xs text-muted-foreground">
                <div className="flex items-center space-x-2.5">
                  <svg className="h-4 w-4 shrink-0 stroke-current text-muted-foreground/80" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 0 1-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 0 0-3.213-9.193 2.056 2.056 0 0 0-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 0 0-10.026 0 1.106 1.106 0 0 0-.987 1.106v7.635m12 0A2.25 2.25 0 0 1 14.25 12h-12" />
                  </svg>
                  <span>Ships within 1–2 business days</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <svg className="h-4 w-4 shrink-0 stroke-current text-muted-foreground/80" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                  </svg>
                  <span>Encrypted & secure checkout</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <svg className="h-4 w-4 shrink-0 stroke-current text-muted-foreground/80" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                  </svg>
                  <span>Carefully packaged with sustainable materials</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}