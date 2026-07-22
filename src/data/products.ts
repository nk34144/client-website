import type {
  Product as CommerceProduct,
  ProductImage,
  ProductInventory,
  ProductVariant,
} from "@/types/commerce";

export interface Product extends Omit<
  CommerceProduct,
  "price" | "image" | "scentProfile" | "variants" | "images" | "inventory"
> {
  price: number;
  image: string;
  scentProfile: string;
  variants: ProductVariant[];
  images: ProductImage[];
  inventory?: ProductInventory[];
}

function createDefaultVariant(product: {
  id: string;
  sku: string;
  title: string;
  price: number;
  category: string;
  image: string;
  scentProfile: string;
}): ProductVariant {
  return {
    id: `${product.id}_variant`,
    sku: product.sku,
    title: product.title,
    size: product.category,
    price: product.price,
    currency: "USD",
    isDefault: true,
    options: [{ name: "Size", value: product.category }],
    weightGrams: product.category.startsWith("6oz") ? 170 : 85,
    requiresShipping: true,
    inventory: {
      sku: product.sku,
      status: "in_stock",
      quantityAvailable: 24,
      trackInventory: true,
      lowStockThreshold: 6,
      continueSellingWhenOutOfStock: false,
    },
    images: [
      {
        src: product.image,
        alt: `${product.title} candle`,
        order: 0,
        isPrimary: true,
      },
    ],
    active: true,
    featured: true,
    status: "active",
  };
}

function createMockProduct({
  id,
  name,
  title,
  description,
  price,
  category,
  scentProfile,
  image,
  sku,
}: {
  id: string;
  name: string;
  title: string;
  description: string;
  price: number;
  category: string;
  scentProfile: string;
  image: string;
  sku: string;
}): Product {
  const defaultVariant = createDefaultVariant({
    id,
    sku,
    title,
    price,
    category,
    image,
    scentProfile,
  });

  return {
    id,
    slug: id.replace(/^prod_/, ""),
    name,
    description,
    shortDescription: description,
    brand: "Nathan Aaron",
    category,
    status: "active",
    currency: "USD",
    basePrice: price,
    price,
    compareAtPrice: undefined,
    salePrice: undefined,
    taxClass: "standard",
    fragrance: scentProfile,
    burnTime: category.startsWith("6oz") ? "35-40 hours" : "18-22 hours",
    waxType: "Beeswax",
    wickType: "Cotton",
    container: category.includes("Glass") ? "Reusable Glass Jar" : "Travel Tin",
    material: "100% pure beeswax",
    dimensions: category,
    tags: ["hand-poured", "beeswax", "candles"],
    collections: ["core-collection"],
    season: "all-season",
    scentProfile,
    image,
    variants: [defaultVariant],
    images: [
      {
        src: image,
        alt: `${name} candle`,
        order: 0,
        isPrimary: true,
      },
    ],
    inventory: [
      {
        sku,
        status: "in_stock",
        quantityAvailable: 24,
        trackInventory: true,
        lowStockThreshold: 6,
        continueSellingWhenOutOfStock: false,
      },
    ],
    seo: {
      title: `${name} | Nathan Aaron`,
      description,
      slug: id.replace(/^prod_/, ""),
      canonicalPath: `/shop/${id}`,
    },
  };
}

export const mockProducts: Product[] = [
  createMockProduct({
    id: "prod_jasmine_6oz",
    name: "Jasmine",
    title: "Jasmine 6 oz",
    description:
      "A fresh, floral scent that fills the room without being overpowering. Perfect for unwinding after a long day.",
    price: 12.0,
    category: "6oz Glass Jar",
    scentProfile: "Sweet • Floral • Calming",
    image: "/jasmine.png",
    sku: "JA-6OZ",
  }),
  createMockProduct({
    id: "prod_golden_orange_6oz",
    name: "Golden Orange",
    title: "Golden Orange 6 oz",
    description:
      "Bright, citrusy, and super uplifting. This is our go-to candle for lazy Sunday mornings.",
    price: 12.0,
    category: "6oz Glass Jar",
    scentProfile: "Citrus • Bright • Fresh",
    image: "/orange.png",
    sku: "GO-6OZ",
  }),
  createMockProduct({
    id: "prod_velvet_rose_6oz",
    name: "Velvet Rose",
    title: "Velvet Rose 6 oz",
    description:
      "Deep, rich rose blended perfectly with the natural sweet scent of pure beeswax.",
    price: 12.0,
    category: "6oz Glass Jar",
    scentProfile: "Rich • Romantic • Earthy",
    image: "/rose.png",
    sku: "VR-6OZ",
  }),
  createMockProduct({
    id: "prod_jasmine_2oz",
    name: "Jasmine (Travel Tin)",
    title: "Jasmine 2 oz",
    description:
      "Our classic Jasmine scent in a smaller 2oz tin. Great for smaller rooms or throwing in your bag when traveling.",
    price: 8.0,
    category: "2oz Travel Tin",
    scentProfile: "Sweet • Floral • Calming",
    image: "/jasmine.png",
    sku: "JA-2OZ",
  }),
  createMockProduct({
    id: "prod_golden_orange_2oz",
    name: "Golden Orange (Travel Tin)",
    title: "Golden Orange 2 oz",
    description:
      "The same bright and citrusy kick, packed into a convenient 2oz tin.",
    price: 8.0,
    category: "2oz Travel Tin",
    scentProfile: "Citrus • Bright • Fresh",
    image: "/orange.png",
    sku: "GO-2OZ",
  }),
  createMockProduct({
    id: "prod_velvet_rose_2oz",
    name: "Velvet Rose (Travel Tin)",
    title: "Velvet Rose 2 oz",
    description:
      "Our rich rose scent in a 2oz tin. A great way to test the scent before grabbing the larger jar.",
    price: 8.0,
    category: "2oz Travel Tin",
    scentProfile: "Rich • Romantic • Earthy",
    image: "/rose.png",
    sku: "VR-2OZ",
  }),
];