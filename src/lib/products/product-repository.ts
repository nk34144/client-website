import { mockProducts, type Product } from "@/data/products";

import {
  cloneProducts,
  createProductSearchIndex,
  matchesProductCategory,
  normalizeSearchTerm,
} from "./product-utils";

export interface ProductRepository {
  getAllProducts(): Promise<readonly Product[]>;
  getProductById(id: string): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<readonly Product[]>;
  searchProducts(search: string): Promise<readonly Product[]>;
}

async function getClonedProducts(): Promise<Product[]> {
  return cloneProducts(mockProducts);
}

function matchesSearch(product: Product, search: string): boolean {
  const normalizedSearch = normalizeSearchTerm(search);

  if (!normalizedSearch) {
    return true;
  }

  return createProductSearchIndex(product).includes(normalizedSearch);
}

export const mockProductRepository: ProductRepository = {
  async getAllProducts(): Promise<readonly Product[]> {
    return getClonedProducts();
  },

  async getProductById(id: string): Promise<Product | undefined> {
    const products = await getClonedProducts();
    return products.find((product) => product.id === id);
  },

  async getProductsByCategory(category: string): Promise<readonly Product[]> {
    const products = await getClonedProducts();
    return products.filter((product) => matchesProductCategory(product, category));
  },

  async searchProducts(search: string): Promise<readonly Product[]> {
    const products = await getClonedProducts();
    return products.filter((product) => matchesSearch(product, search));
  },
};