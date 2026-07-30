import type { Metadata } from "next";

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://nathanaaroncandles.com";
}

export const metadata: Metadata = {
  title: "Checkout | Nathan Aaron",
  description: "Complete your purchase of handcrafted beeswax candles.",
  openGraph: {
    title: "Checkout | Nathan Aaron",
    description: "Complete your purchase of handcrafted beeswax candles.",
    type: "website",
    siteName: "Nathan Aaron Artisanal Candles",
    url: `${getSiteUrl()}/checkout`,
  },
  twitter: {
    card: "summary",
    title: "Checkout | Nathan Aaron",
    description: "Complete your purchase of handcrafted beeswax candles.",
  },
  alternates: {
    canonical: `${getSiteUrl()}/checkout`,
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background py-16 sm:py-24 text-foreground">
      <div className="luxury-container">
        <header className="mb-12 max-w-3xl">
          <p className="font-sans text-xs uppercase tracking-luxury text-accent font-semibold mb-3">
            Checkout
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal leading-tight">
            Checkout
          </h1>
        </header>
        <p className="text-foreground/75">Checkout page - Square integration pending.</p>
      </div>
    </main>
  );
}