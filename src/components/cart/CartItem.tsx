"use client";

import Image from "next/image";
import Link from "next/link";

import type { CartItem as CartLineItem } from "@/context/CartContext";
import { formatCurrency } from "@/lib/cart/pricing";

import { QuantitySelector } from "./QuantitySelector";

type CartItemProps = {
  item: CartLineItem;
  onDecrease: () => void;
  onIncrease: () => void;
  onRemove: () => void;
};

export function CartItem({ item, onDecrease, onIncrease, onRemove }: CartItemProps) {
  return (
    <article className="grid gap-5 border border-border bg-surface p-4 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-6 sm:p-6 shadow-premium-sm">
      <Link
        href={`/shop/${item.productId}`}
        className="group relative block aspect-4/5 overflow-hidden bg-muted/20"
        aria-label={`View details for ${item.name}`}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 40vw, 112px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <span className="font-sans text-[10px] uppercase tracking-widest text-accent font-semibold">
              {item.category}
            </span>
            <Link
              href={`/shop/${item.productId}`}
              className="block focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              <h2 className="font-serif text-xl sm:text-2xl text-primary font-normal leading-tight transition-colors hover:text-accent">
                {item.name}
              </h2>
            </Link>
            <p className="font-sans text-sm text-foreground/70 leading-relaxed max-w-2xl">
              {item.scentProfile}
            </p>
          </div>

          <p className="font-sans text-base text-primary font-medium tracking-wide">
            {formatCurrency(item.price)}
          </p>
        </div>

        <p className="font-sans text-sm text-foreground/75 leading-relaxed max-w-3xl">
          {item.description}
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <QuantitySelector value={item.quantity} onDecrease={onDecrease} onIncrease={onIncrease} />

          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center justify-center text-xs uppercase tracking-widest text-foreground/60 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
