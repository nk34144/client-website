import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { mockProducts } from "@/data/products";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://nathanaaroncandles.com";
}

function ProductJsonLd({ product }: { product: typeof mockProducts[0] }) {
  const siteUrl = getSiteUrl();
  const defaultVariant = product.variants.find((v) => v.isDefault) ?? product.variants[0];
  const availability = defaultVariant?.inventory?.status === "in_stock"
    ? "https://schema.org/InStock"
    : defaultVariant?.inventory?.status === "low_stock"
    ? "https://schema.org/LimitedAvailability"
    : "https://schema.org/OutOfStock";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((img) => `${siteUrl}${img.src}`),
    sku: defaultVariant?.sku ?? product.id,
    brand: {
      "@type": "Brand",
      name: product.brand ?? "Nathan Aaron",
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/shop/${product.id}`,
      priceCurrency: defaultVariant?.currency ?? "USD",
      price: defaultVariant?.price ?? product.price,
      availability,
      seller: {
        "@type": "Organization",
        name: "Nathan Aaron Artisanal Candles",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;

  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    return {
      title: "Product Not Found | Nathan Aaron",
    };
  }

  const siteUrl = getSiteUrl();

  return {
    title: `${product.name} | Nathan Aaron`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Nathan Aaron`,
      description: product.description,
      type: "website",
      siteName: "Nathan Aaron Artisanal Candles",
      url: `${siteUrl}/shop/${product.id}`,
      images: product.images.map((img) => ({
        url: `${siteUrl}${img.src}`,
        alt: img.alt,
      })),
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Nathan Aaron`,
      description: product.description,
      images: product.images.map((img) => `${siteUrl}${img.src}`),
    },
    alternates: {
      canonical: `${siteUrl}/shop/${product.id}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps) {
  const { id } = await params;

  const product = mockProducts.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <ProductJsonLd product={product} />
      <main className="min-h-screen bg-background text-foreground py-16 sm:py-24">
        <div className="luxury-container max-w-6xl mx-auto">

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-xs font-sans uppercase tracking-widest text-foreground/60"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link
                  href="/shop"
                  className="hover:text-primary transition-colors"
                >
                  Shop
                </Link>
              </li>

              <li aria-hidden="true">/</li>

              <li className="text-primary font-medium">
                {product.name}
              </li>
            </ol>
          </nav>


          {/* Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">


            {/* Image */}
            <div className="lg:col-span-6 w-full">
              <div className="relative aspect-4/5 bg-surface border border-border shadow-premium-lg overflow-hidden">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover"
                />

              </div>
            </div>


            {/* Information */}
            <div className="lg:col-span-6 flex flex-col">


              <span className="text-xs uppercase tracking-luxury text-accent font-semibold mb-3">
                {product.category}
              </span>


              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary leading-tight mb-5">
                {product.name}
              </h1>


              <ProductDetailClient product={product} />


              {/* Scent */}
              <div className="border-y border-border py-4 mb-6">

                <span className="text-xs uppercase tracking-wider text-foreground/60 block mb-2">
                  Scent Profile
                </span>

                <p className="text-sm font-medium text-accent">
                  {product.scentProfile}
                </p>

              </div>


              {/* Description */}
              <p className="text-base leading-relaxed text-foreground/85 mb-8">
                {product.description}
              </p>


              {/* Product Details */}
              <div className="border-t border-border pt-8 space-y-6">


                <section>
                  <h2 className="font-serif text-lg text-primary mb-2">
                    Ingredients & Materials
                  </h2>

                  <p className="text-sm text-foreground/75 leading-relaxed">
                    100% pure, unbleached beeswax, botanical essential oils,
                    and an untreated lead-free cotton wick. Hand-poured in
                    South Windsor, Connecticut.
                  </p>
                </section>


                <section className="border-t border-border/60 pt-6">

                  <h2 className="font-serif text-lg text-primary mb-2">
                    Burning Instructions
                  </h2>

                  <p className="text-sm text-foreground/75 leading-relaxed">
                    Trim wick before each burn. Allow the first burn to reach
                    the edges of the vessel to prevent tunneling. Never leave
                    a candle unattended.
                  </p>

                </section>


                <section className="border-t border-border/60 pt-6">

                  <h2 className="font-serif text-lg text-primary mb-2">
                    Product Dimensions
                  </h2>

                  <ul className="text-sm text-foreground/75 space-y-1">

                    <li>
                      <strong className="text-foreground">
                        Vessel Size:
                      </strong>{" "}
                      {product.category}
                    </li>

                    <li>
                      <strong className="text-foreground">
                        Container:
                      </strong>{" "}
                      Reusable Glass Jar or Travel Tin
                    </li>

                    <li>
                      <strong className="text-foreground">
                        Craftsmanship:
                      </strong>{" "}
                      Hand-Poured in Connecticut, USA
                    </li>

                  </ul>

                </section>


              </div>

            </div>

          </div>

        </div>
      </main>
    </>
  );
}