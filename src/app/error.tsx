"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased bg-background text-foreground">
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="flex flex-col items-center gap-4">
              <svg
                className="h-16 w-16 text-amber"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl text-primary font-normal leading-tight">
                  Something went wrong
                </h1>
                <p className="mt-2 font-sans text-base text-foreground/75 leading-relaxed">
                  We are sorry, but an unexpected error occurred. Our team has been notified.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={reset}
                className="inline-flex w-full items-center justify-center px-6 py-3 bg-primary text-background text-xs uppercase tracking-widest font-medium hover:bg-accent hover:text-primary transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
              >
                Try again
              </button>
              <Link
                href="/"
                className="inline-flex w-full items-center justify-center px-6 py-3 border border-border bg-background text-xs uppercase tracking-widest text-primary font-medium hover:bg-surface transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
              >
                Go home
              </Link>
            </div>

            <p className="font-sans text-xs text-foreground/50">
              Error reference: {error.digest ?? "unknown"}
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}