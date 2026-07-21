export {
  cloneProducts,
  createProductSearchIndex,
  getUniqueProductCategories,
  limitProducts,
  matchesProductCategory,
  matchesProductQuery,
  normalizeSearchTerm,
  sortProductsByField,
} from "./product-utils";

export {
  getProductById,
  getProductCategories,
  getProducts,
  getProductsByCategory,
  productService,
  searchProducts,
} from "./product-service";

export type {
  ProductCatalogAdapter,
  ProductCatalogQuery,
  ProductSortField,
} from "./product-utils";
