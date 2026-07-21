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
  return normalizeSearchTerm(
    [product.name, product.description, product.category, product.scentProfile]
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
  return products.map((product) => ({ ...product }));
}

export function getUniqueProductCategories(products: readonly Product[]): string[] {
  return [...new Set(products.map((product) => product.category))].sort((left, right) =>
    PRODUCT_COLLATOR.compare(left, right),
  );
}
