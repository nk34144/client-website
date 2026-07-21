import type { Metadata } from "next";

import { CartPageClient } from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
	title: "Your Cart | Nathan Aaron",
	description: "Review your handcrafted candle selection before checkout.",
};

export default function CartPage() {
	return (
		<main className="min-h-screen bg-background py-16 sm:py-24 text-foreground">
			<div className="luxury-container">
				<header className="mb-12 max-w-3xl">
					<p className="font-sans text-xs uppercase tracking-luxury text-accent font-semibold mb-3">
						Shopping Bag
					</p>
					<h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-primary font-normal leading-tight">
						Your Cart
					</h1>
					<p className="mt-4 max-w-2xl font-sans text-sm sm:text-base text-foreground/75 leading-relaxed">
						Review your selected candles, adjust quantities, and continue when you are ready.
					</p>
				</header>

				<CartPageClient />
			</div>
		</main>
	);
}
