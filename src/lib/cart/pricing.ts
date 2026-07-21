import type { CartItem } from "@/context/CartContext";

export interface CartPricingAdjustments {
  discount?: number;
  shipping?: number;
  tax?: number;
  promotionSavings?: number;
  freeShippingThreshold?: number;
}

export interface CartPricingSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  estimatedTotal: number;
  totalItems: number;
  totalUniqueItems: number;
  remainingForFreeShipping: number | null;
  isEligibleForFreeShipping: boolean;
  promotionSavings: number;
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function calculateCartPricing(
  cart: CartItem[],
  adjustments: CartPricingAdjustments = {}
): CartPricingSummary {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalUniqueItems = cart.length;

  const discount = adjustments.discount ?? 0;
  const shipping = adjustments.shipping ?? 0;
  const tax = adjustments.tax ?? 0;
  const promotionSavings = adjustments.promotionSavings ?? discount;
  const estimatedTotal = Math.max(0, subtotal - discount + shipping + tax);

  let remainingForFreeShipping: number | null = null;
  let isEligibleForFreeShipping = false;

  if (typeof adjustments.freeShippingThreshold === "number") {
    const threshold = adjustments.freeShippingThreshold;
    isEligibleForFreeShipping = subtotal >= threshold;
    remainingForFreeShipping = isEligibleForFreeShipping
      ? 0
      : Math.max(0, threshold - subtotal);
  }

  return {
    subtotal,
    discount,
    shipping,
    tax,
    estimatedTotal,
    totalItems,
    totalUniqueItems,
    remainingForFreeShipping,
    isEligibleForFreeShipping,
    promotionSavings,
  };
}