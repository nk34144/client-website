"use client";

import Link from "next/link";

import { type CartPricingSummary, formatCurrency } from "@/lib/cart/pricing";

type CartSummaryProps = {
  summary: CartPricingSummary;
  onClearCart: () => void;
  continueShoppingHref?: string;
  checkoutHref?: string;
};

function SummaryRow({
  label,
  value,
  emphasis = false,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border/60 last:border-b-0">
      <span className="font-sans text-sm text-foreground/75">{label}</span>
      <span className={`font-sans ${emphasis ? "text-base text-primary font-medium" : "text-sm text-primary"}`}>
        {value}
      </span>
    </div>
  );
}

export function CartSummary({
  summary,
  onClearCart,
  continueShoppingHref = "/shop",
  checkoutHref = "/checkout",
}: CartSummaryProps) {
  return (
    <aside className="border border-border bg-surface p-6 sm:p-8 shadow-premium-md sticky top-28">
      <div className="space-y-6">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-widest text-accent font-semibold mb-2">
            Order Summary
          </p>
          <h2 className="font-serif text-2xl text-primary font-normal leading-tight">
            Pricing Details
          </h2>
        </div>

        <div>
          <SummaryRow label="Items" value={`${summary.totalItems}`} />
          <SummaryRow label="Unique products" value={`${summary.totalUniqueItems}`} />
          <SummaryRow label="Subtotal" value={formatCurrency(summary.subtotal)} />

          {summary.discount > 0 ? (
            <SummaryRow label="Discount" value={`- ${formatCurrency(summary.discount)}`} />
          ) : null}

          {summary.promotionSavings > 0 ? (
            <SummaryRow
              label="Promotion savings"
              value={`- ${formatCurrency(summary.promotionSavings)}`}
            />
          ) : null}

          <SummaryRow
            label="Shipping"
            value={summary.shipping > 0 ? formatCurrency(summary.shipping) : "Calculated at checkout"}
          />
          <SummaryRow
            label="Tax"
            value={summary.tax > 0 ? formatCurrency(summary.tax) : "Calculated at checkout"}
          />
          <SummaryRow
            label="Estimated total"
            value={formatCurrency(summary.estimatedTotal)}
            emphasis
          />
        </div>

        {summary.remainingForFreeShipping !== null ? (
          <p className="rounded-sm border border-amber/20 bg-amber/5 px-4 py-3 font-sans text-sm text-primary leading-relaxed">
            {summary.isEligibleForFreeShipping
              ? "Free shipping threshold reached."
              : `Spend ${formatCurrency(summary.remainingForFreeShipping)} more for free shipping.`}
          </p>
        ) : (
          <p className="font-sans text-sm text-foreground/65 leading-relaxed">
            Shipping, discounts, and taxes are calculated at checkout.
          </p>
        )}

        <div className="space-y-3">
          <Link
            href={checkoutHref}
            className="inline-flex w-full items-center justify-center px-6 py-3 bg-primary text-background text-xs uppercase tracking-widest font-medium hover:bg-accent hover:text-primary transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            Checkout
          </Link>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href={continueShoppingHref}
              className="inline-flex items-center justify-center px-6 py-3 border border-border bg-background text-xs uppercase tracking-widest text-primary font-medium hover:bg-surface transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              Continue Shopping
            </Link>

            <button
              type="button"
              onClick={onClearCart}
              className="inline-flex items-center justify-center px-6 py-3 border border-border bg-background text-xs uppercase tracking-widest text-foreground/70 font-medium hover:text-accent hover:border-accent transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}