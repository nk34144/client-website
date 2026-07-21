"use client";

import Link from "next/link";
import { useMemo } from "react";

import { CartItem as CartLineItem } from "@/context/CartContext";
import { useCart } from "@/hooks/useCart";
import { calculateCartPricing } from "@/lib/cart/pricing";

import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartPageClient() {
  const { cart, clearCart, isHydrated, removeItem, updateQuantity } = useCart();

  const summary = useMemo(() => calculateCartPricing(cart), [cart]);

  if (!isHydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="space-y-6">
          <div className="h-40 border border-border bg-surface/70 animate-pulse" />
          <div className="h-40 border border-border bg-surface/70 animate-pulse" />
        </section>
        <div className="h-96 border border-border bg-surface/70 animate-pulse" />
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="border border-border bg-surface px-6 py-12 sm:px-10 sm:py-14 text-center shadow-premium-sm max-w-3xl">
        <p className="font-sans text-xs uppercase tracking-widest text-accent font-semibold mb-4">
          Your Cart is Empty
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl text-primary font-normal leading-tight mb-4">
          Discover a candle that fits the moment
        </h2>
        <p className="font-sans text-sm sm:text-base text-foreground/75 leading-relaxed max-w-xl mx-auto mb-8">
          Explore the collection and return here when you are ready to review your selection.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-background text-xs uppercase tracking-widest font-medium hover:bg-accent hover:text-primary transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            Shop Candles
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-border bg-background text-xs uppercase tracking-widest text-primary font-medium hover:bg-surface transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      <section aria-label="Cart items" className="space-y-6">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
          <p className="font-sans text-xs uppercase tracking-widest text-accent font-semibold">
            {summary.totalItems} {summary.totalItems === 1 ? "Item" : "Items"}
          </p>
          <p className="font-sans text-xs uppercase tracking-widest text-foreground/50">
            {summary.totalUniqueItems} unique {summary.totalUniqueItems === 1 ? "product" : "products"}
          </p>
        </div>

        <div className="space-y-5">
          {cart.map((item: CartLineItem) => (
            <CartItem
              key={item.id}
              item={item}
              onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
              onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
              onRemove={() => removeItem(item.id)}
            />
          ))}
        </div>
      </section>

      <CartSummary
        summary={summary}
        onClearCart={clearCart}
        continueShoppingHref="/shop"
        checkoutHref="/checkout"
      />
    </div>
  );
}