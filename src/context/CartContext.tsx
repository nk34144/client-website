"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/types/commerce";
import type { ProductVariant } from "@/types/commerce";
import { mockProducts } from "@/data/products";

/* ==========================================================================
   Constants
   ========================================================================== */

export const CART_STORAGE_KEY = "nathan_aaron_cart";

/* ==========================================================================
   Types
   ========================================================================== */

export interface CartItem extends Omit<Product, "id"> {
  id: string;
  productId: string;
  variantId: string;
  variant: ProductVariant;
  quantity: number;
  price: number;
  image: string;
}

export interface CartContextType {
  cart: CartItem[];
  isHydrated: boolean;

  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  itemCount: number;
  subtotal: number;
}

/* ==========================================================================
   Context
   ========================================================================== */

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);

CartContext.displayName = "CartContext";

/* ==========================================================================
   Provider
   ========================================================================== */

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  /* ------------------------------------------------------------------------
     Load cart from localStorage
     ------------------------------------------------------------------------ */

  useEffect(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);

      if (storedCart) {
        const parsed = JSON.parse(storedCart);

        if (Array.isArray(parsed)) {
          // Reconstruct cart items using the current product catalog. Invalid legacy entries are discarded.
          // Reconstruct cart items using the current product catalog.
          // Invalid legacy entries are discarded.
          const migrated: CartItem[] = (parsed as unknown[]).reduce<CartItem[]>((acc, raw) => {
            // Ensure the raw entry is an object.
            if (typeof raw !== "object" || raw === null) return acc;
            const rawItem = raw as Record<string, unknown>;

            const productId = (rawItem.productId as string | undefined) ??
              (typeof rawItem.id === "string" ? rawItem.id.split("_")[0] : undefined);
            const variantId = (rawItem.variantId as string | undefined) ?? "";

            // If we cannot determine a productId, skip this entry.
            if (!productId) return acc;

            // Find matching product and variant from the static mock catalog.
            const product = mockProducts.find((p: Product) => p.id === productId);
            const variant = product?.variants.find((v: ProductVariant) => v.id === variantId);

            if (product && variant) {
              // Build a CartItem using the current product data.
              const cartItem: CartItem = {
                ...product,
                id: `${product.id}_${variant.id}`,
                productId: product.id,
                variantId: variant.id,
                variant,
                price: variant.price,
                image: product.image ?? "",
                quantity: typeof rawItem.quantity === "number" ? rawItem.quantity : 1,
              };
              acc.push(cartItem);
            }
            // If we cannot reconstruct a valid variant, skip this entry.
            return acc;
          }, []);
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCart(migrated);
        }
      }
    } catch (error) {
      console.error("Unable to load shopping cart:", error);
    }
    setIsHydrated(true);
  }, []);

  /* ------------------------------------------------------------------------
     Save cart whenever it changes
     ------------------------------------------------------------------------ */

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Unable to save shopping cart:", error);
    }
  }, [cart, isHydrated]);

  /* ------------------------------------------------------------------------
     Cart Actions
     ------------------------------------------------------------------------ */

  const addItem = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      if (quantity <= 0) return;

      const cartLineId = `${product.id}_${variant.id}`;

      setCart((previousCart) => {
        const existing = previousCart.find(
          (item) => item.id === cartLineId
        );

        if (existing) {
          return previousCart.map((item) =>
            item.id === cartLineId
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                }
              : item
          );
        }

        return [
          ...previousCart,
          {
            ...product,
            id: cartLineId,
            productId: product.id,
            variantId: variant.id,
            variant,
            price: variant.price,
            image: product.image ?? "",
            quantity,
          },
        ];
      });
    },
    []
  );

  const removeItem = useCallback((id: string) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }, []);

  const updateQuantity = useCallback(
    (id: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(id);
        return;
      }

      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === id
            ? {
                ...item,
                quantity,
              }
            : item
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  /* ------------------------------------------------------------------------
     Derived Values
     ------------------------------------------------------------------------ */

  const itemCount = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cart]);

  /* ------------------------------------------------------------------------
     Memoized Context Value
     ------------------------------------------------------------------------ */

  const value = useMemo<CartContextType>(
    () => ({
      cart,
      isHydrated,

      addItem,
      removeItem,
      updateQuantity,
      clearCart,

      itemCount,
      subtotal,
    }),
    [
      cart,
      isHydrated,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      itemCount,
      subtotal,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
