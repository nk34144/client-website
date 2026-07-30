import { MetadataRoute } from "next";

import { mockProducts } from "@/data/products";

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://nathanaaroncandles.com";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const currentDate = new Date();

  const staticRoutes = [
    {
      url: siteUrl,
      lastModified: currentDate,
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    {
      url: `${siteUrl}/shop`,
      lastModified: currentDate,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
  ];

  const productRoutes = mockProducts.map((product) => ({
    url: `${siteUrl}/shop/${product.id}`,
    lastModified: new Date(product.updatedAt ?? currentDate),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}