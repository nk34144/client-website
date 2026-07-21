"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/data/products";

/* ==========================================================================
   Constants
   ========================================================================== */

export const CART_STORAGE_KEY = "nathan_aaron_cart";

/* ==========================================================================
   Types
   ========================================================================== */

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  cart: CartItem[];
  isHydrated: boolean;

  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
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
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setCart(parsed);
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
    (product: Product, quantity = 1) => {
      if (quantity <= 0) return;

      setCart((previousCart) => {
        const existing = previousCart.find(
          (item) => item.id === product.id
        );

        if (existing) {
          return previousCart.map((item) =>
            item.id === product.id
              ? {
                  ...item,
                  quantity: item.quantity + quantity,
                }
              : item
          );
        }

        return [...previousCart, { ...product, quantity }];
      });
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId)
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId);
        return;
      }

      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === productId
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