import { mockProducts, type Product } from "@/data/products";

import {
  cloneProducts,
  getUniqueProductCategories,
  limitProducts,
  matchesProductCategory,
  matchesProductQuery,
  sortProductsByField,
  type ProductCatalogAdapter,
  type ProductCatalogQuery,
} from "./product-utils";

class MockProductCatalogAdapter implements ProductCatalogAdapter {
  async listProducts(): Promise<readonly Product[]> {
    return mockProducts;
  }
}

const defaultCatalogAdapter = new MockProductCatalogAdapter();

async function resolveProducts(
  adapter: ProductCatalogAdapter = defaultCatalogAdapter,
): Promise<Product[]> {
  const products = await adapter.listProducts();
  return cloneProducts(products);
}

export async function getProducts(
  query: ProductCatalogQuery = {},
  adapter: ProductCatalogAdapter = defaultCatalogAdapter,
): Promise<Product[]> {
  const products = await resolveProducts(adapter);

  const filteredProducts = products.filter(
    (product) => matchesProductQuery(product, query.search ?? "") && matchesProductCategory(product, query.category),
  );

  const sortedProducts = query.sortBy
    ? sortProductsByField(filteredProducts, query.sortBy)
    : filteredProducts;

  return limitProducts(sortedProducts, query.limit);
}

export async function getProductById(
  id: string,
  adapter: ProductCatalogAdapter = defaultCatalogAdapter,
): Promise<Product | undefined> {
  const products = await resolveProducts(adapter);
  return products.find((product) => product.id === id);
}

export async function getProductsByCategory(
  category: string,
  adapter: ProductCatalogAdapter = defaultCatalogAdapter,
): Promise<Product[]> {
  return getProducts({ category }, adapter);
}

export async function searchProducts(
  search: string,
  adapter: ProductCatalogAdapter = defaultCatalogAdapter,
): Promise<Product[]> {
  return getProducts({ search }, adapter);
}

export async function getProductCategories(
  adapter: ProductCatalogAdapter = defaultCatalogAdapter,
): Promise<string[]> {
  const products = await resolveProducts(adapter);
  return getUniqueProductCategories(products);
}

export const productService = {
  getProducts,
  getProductById,
  getProductsByCategory,
  searchProducts,
  getProductCategories,
} as const;
