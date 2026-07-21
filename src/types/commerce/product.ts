export type CurrencyCode = "USD";

export type ProductStatus = "draft" | "active" | "archived";

export type ProductVariantOptionValue = string;

export interface ProductVariantOption {
  name: string;
  value: ProductVariantOptionValue;
}

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  price: number;
  currency: CurrencyCode;
  isDefault?: boolean;
  options: ProductVariantOption[];
  weightGrams?: number;
  requiresShipping?: boolean;
  isActive: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
  order: number;
}

export interface ProductInventory {
  sku: string;
  quantityAvailable: number;
  lowStockThreshold?: number;
  continueSellingWhenOutOfStock?: boolean;
  updatedAt?: string;
}

export interface ProductSeo {
  title?: string;
  description?: string;
  slug?: string;
  canonicalPath?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription?: string;
  brand?: string;
  category: string;
  status: ProductStatus;
  currency: CurrencyCode;
  basePrice?: number;
  variants: ProductVariant[];
  images: ProductImage[];
  inventory?: ProductInventory[];
  seo?: ProductSeo;
  createdAt?: string;
  updatedAt?: string;
}
