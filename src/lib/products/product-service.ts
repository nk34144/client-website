import type { Product } from "@/data/products";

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
import { mockProductRepository } from "./product-repository";

async function resolveProducts(
  adapter?: ProductCatalogAdapter,
): Promise<Product[]> {
  if (adapter) {
    const products = await adapter.listProducts();
    return cloneProducts(products);
  }

  const products = await mockProductRepository.getAllProducts();
  return cloneProducts(products);
}

export async function getProducts(
  query: ProductCatalogQuery = {},
  adapter?: ProductCatalogAdapter,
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
  adapter?: ProductCatalogAdapter,
): Promise<Product | undefined> {
  const products = await resolveProducts(adapter);
  return products.find((product) => product.id === id);
}

export async function getProductsByCategory(
  category: string,
  adapter?: ProductCatalogAdapter,
): Promise<Product[]> {
  return getProducts({ category }, adapter);
}

export async function searchProducts(
  search: string,
  adapter?: ProductCatalogAdapter,
): Promise<Product[]> {
  return getProducts({ search }, adapter);
}

export async function getProductCategories(
  adapter?: ProductCatalogAdapter,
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
