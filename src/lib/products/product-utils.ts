import type { Product } from "@/data/products";

const PRODUCT_COLLATOR = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

export type ProductSortField = "name" | "price" | "category";

export interface ProductCatalogQuery {
  search?: string;
  category?: string;
  limit?: number;
  sortBy?: ProductSortField;
}

export interface ProductCatalogAdapter {
  listProducts(): Promise<readonly Product[]>;
}

export function normalizeSearchTerm(value: string): string {
  return value.trim().toLowerCase();
}

export function createProductSearchIndex(product: Product): string {
  const variantSearchTerms = product.variants.flatMap((variant) => [
    variant.id,
    variant.sku,
    variant.title,
    variant.size,
    variant.volume,
    variant.weight,
    variant.price.toString(),
    variant.compareAtPrice?.toString(),
    variant.options.map((option) => `${option.name} ${option.value}`),
    variant.images?.map((image) => `${image.alt} ${image.src}`),
    variant.inventory
      ? [
          variant.inventory.sku,
          variant.inventory.locationName,
          variant.inventory.warehouseName,
          variant.inventory.status,
        ]
      : [],
  ]);

  return normalizeSearchTerm(
    [
      product.name,
      product.description,
      product.shortDescription,
      product.category,
      product.brand,
      product.scentProfile,
      product.fragrance,
      product.burnTime,
      product.waxType,
      product.wickType,
      product.container,
      product.material,
      product.dimensions,
      product.tags?.join(" "),
      product.collections?.join(" "),
      product.season,
      product.price?.toString(),
      product.compareAtPrice?.toString(),
      product.salePrice?.toString(),
      product.image,
      product.images.map((image) => `${image.alt} ${image.src} ${image.cdnUrl ?? ""}`),
      product.inventory?.map((inventory) =>
        [
          inventory.sku,
          inventory.locationName,
          inventory.warehouseName,
          inventory.status,
        ]
          .filter(Boolean)
          .join(" "),
      ),
      variantSearchTerms,
    ]
      .filter(Boolean)
      .join(" "),
  );
}

export function matchesProductQuery(product: Product, query: string): boolean {
  const normalizedQuery = normalizeSearchTerm(query);

  if (!normalizedQuery) {
    return true;
  }

  return createProductSearchIndex(product).includes(normalizedQuery);
}

export function matchesProductCategory(product: Product, category?: string): boolean {
  if (!category) {
    return true;
  }

  return normalizeSearchTerm(product.category) === normalizeSearchTerm(category);
}

export function sortProductsByField(
  products: readonly Product[],
  sortBy: ProductSortField = "name",
): Product[] {
  const sortedProducts = [...products];

  sortedProducts.sort((left, right) => {
    if (sortBy === "price") {
      return left.price - right.price;
    }

    if (sortBy === "category") {
      const categoryComparison = PRODUCT_COLLATOR.compare(left.category, right.category);

      if (categoryComparison !== 0) {
        return categoryComparison;
      }
    }

    return PRODUCT_COLLATOR.compare(left.name, right.name);
  });

  return sortedProducts;
}

export function limitProducts(products: readonly Product[], limit?: number): Product[] {
  if (typeof limit !== "number") {
    return [...products];
  }

  return products.slice(0, Math.max(0, limit));
}

export function cloneProducts(products: readonly Product[]): Product[] {
  return products.map((product) => ({
    ...product,
    variants: product.variants.map((variant) => ({
      ...variant,
      options: variant.options.map((option) => ({ ...option })),
      images: variant.images?.map((image) => ({ ...image })),
      inventory: variant.inventory ? { ...variant.inventory } : undefined,
    })),
    images: product.images.map((image) => ({ ...image })),
    inventory: product.inventory?.map((inventory) => ({ ...inventory })),
  }));
}

export function getUniqueProductCategories(products: readonly Product[]): string[] {
  return [...new Set(products.map((product) => product.category))].sort((left, right) =>
    PRODUCT_COLLATOR.compare(left, right),
  );
}
