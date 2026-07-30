"use client";

type QuantitySelectorProps = {
  value: number;
  onDecrease: () => void;
  onIncrease: () => void;
  disabled?: boolean;
  className?: string;
};

function mergeClassNames(...values: Array<string | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function QuantitySelector({
  value,
  onDecrease,
  onIncrease,
  disabled = false,
  className,
}: QuantitySelectorProps) {
  const decreaseDisabled = disabled || value <= 1;

  return (
    <div
      className={mergeClassNames(
        "inline-flex items-center overflow-hidden border border-border bg-background shadow-premium-sm",
        className
      )}
    >
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 disabled:cursor-not-allowed disabled:text-foreground/30"
        onClick={onDecrease}
        disabled={decreaseDisabled}
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span
        className="min-w-12 px-4 text-center font-sans text-sm font-medium text-primary"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 disabled:cursor-not-allowed disabled:text-foreground/30"
        onClick={onIncrease}
        disabled={disabled}
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}