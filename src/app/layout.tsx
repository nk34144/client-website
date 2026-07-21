import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

import { CartProvider } from "@/context/CartContext";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nathan Aaron Artisanal Candles",
  description: "Luxury handcrafted beeswax candles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} min-h-screen flex flex-col antialiased bg-background text-foreground`}
      >
        <CartProvider>
          <Navbar />

          <div className="flex flex-1 flex-col">{children}</div>

          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}