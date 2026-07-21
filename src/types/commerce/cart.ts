import type { CurrencyCode } from "./product";

export interface CartLineAttribute {
  name: string;
  value: string;
}

export interface CartLineVariantSnapshot {
  id: string;
  sku: string;
  title: string;
  price: number;
  currency: CurrencyCode;
  options: CartLineAttribute[];
}

export interface CartLineProductSnapshot {
  id: string;
  slug: string;
  name: string;
  image?: string;
  category?: string;
}

export interface CartLine {
  id: string;
  productId: string;
  variantId: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  currency: CurrencyCode;
  product: CartLineProductSnapshot;
  variant: CartLineVariantSnapshot;
  attributes?: CartLineAttribute[];
  addedAt: string;
  updatedAt: string;
}

export type SavedForLaterItem = CartLine;

export interface RecentlyViewedItem {
  productId: string;
  variantId?: string;
  viewedAt: string;
}

export interface CartSummaryTotals {
  subtotal: number;
  itemCount: number;
  uniqueItemCount: number;
  discount: number;
  shipping: number;
  tax: number;
  estimatedTotal: number;
}
