export type CurrencyCode = "USD";

export type ProductStatus = "draft" | "active" | "archived" | "discontinued" | "hidden";
export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";
export type ProductSeason = "spring" | "summer" | "fall" | "winter" | string;

export interface ProductAttribute {
  name: string;
  value: string;
}

export type ProductVariantOptionValue = string;

export interface ProductVariantOption {
  name: string;
  value: ProductVariantOptionValue;
}

export interface ProductVariant {
  id: string;
  sku: string;
  title: string;
  size?: string;
  volume?: string;
  weight?: string;
  price: number;
  compareAtPrice?: number;
  currency: CurrencyCode;
  isDefault?: boolean;
  options: ProductVariantOption[];
  weightGrams?: number;
  requiresShipping?: boolean;
  inventory?: ProductInventory;
  images?: ProductImage[];
  active: boolean;
  featured?: boolean;
  status?: ProductStatus;
  squareCatalogObjectId?: string;
  squareVersion?: number;
  squareLocationId?: string;
  squareUpdatedAt?: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  order: number;
  isPrimary?: boolean;
  cdnUrl?: string;
  squareImageId?: string;
}

export interface ProductInventory {
  sku: string;
  status?: InventoryStatus;
  quantityAvailable: number;
  trackInventory?: boolean;
  lowStockThreshold?: number;
  continueSellingWhenOutOfStock?: boolean;
  allowBackorder?: boolean;
  locationId?: string;
  locationName?: string;
  warehouseId?: string;
  warehouseName?: string;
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
  price?: number;
  compareAtPrice?: number;
  salePrice?: number;
  taxClass?: string;
  discountIds?: string[];
  fragrance?: string;
  burnTime?: string;
  waxType?: string;
  wickType?: string;
  container?: string;
  material?: string;
  dimensions?: string;
  attributes?: ProductAttribute[];
  tags?: string[];
  collections?: string[];
  season?: ProductSeason;
  scentProfile?: string;
  image?: string;
  variants: ProductVariant[];
  images: ProductImage[];
  inventory?: ProductInventory[];
  seo?: ProductSeo;
  createdAt?: string;
  updatedAt?: string;
  squareCatalogObjectId?: string;
  squareVersion?: number;
  squareLocationId?: string;
  squareUpdatedAt?: string;
}
