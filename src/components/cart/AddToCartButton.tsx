"use client";

import { useEffect, useRef, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from "react";

import type { Product, ProductVariant } from "@/types/commerce";
import { useCart } from "@/hooks/useCart";

type AddToCartButtonProps = {
  product: Product;
  variant?: ProductVariant;
  quantity?: number;
  className?: string;
  disabled?: boolean;
  children?: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "disabled" | "type" | "onClick">;

const DEFAULT_BUTTON_CLASS_NAME =
  "inline-flex items-center justify-center px-5 py-2.5 bg-primary text-background text-xs tracking-editorial font-medium transition-colors duration-300 hover:bg-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary disabled:hover:text-background";

const SUCCESS_RESET_MS = 1000;

function mergeClassNames(...values: Array<string | undefined>) {
  return values.filter(Boolean).join(" ");
}

function getDefaultVariant(product: Product): ProductVariant | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  return product.variants.find((variant) => variant.isDefault) ?? product.variants[0];
}

export function AddToCartButton({
  product,
  variant,
  quantity = 1,
  className,
  disabled = false,
  children,
  ...buttonProps
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [isSuccessVisible, setIsSuccessVisible] = useState(false);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Resolve variant: use provided variant, or fall back to product's default variant
  const resolvedVariant = variant ?? getDefaultVariant(product);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const isDisabled = disabled || isSuccessVisible || !resolvedVariant;
  const defaultLabel = children ?? "Add to Cart";

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (isDisabled || !resolvedVariant) {
      event.preventDefault();
      return;
    }

    addItem(product, resolvedVariant, quantity);
    setIsSuccessVisible(true);

    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = setTimeout(() => {
      setIsSuccessVisible(false);
      resetTimerRef.current = null;
    }, SUCCESS_RESET_MS);
  }

  return (
    <button
      {...buttonProps}
      type="button"
      disabled={isDisabled}
      aria-disabled={isDisabled}
      onClick={handleClick}
      className={mergeClassNames(DEFAULT_BUTTON_CLASS_NAME, className)}
    >
      {isSuccessVisible ? "Added!" : defaultLabel}
    </button>
  );
}
