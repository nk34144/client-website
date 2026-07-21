"use client";

import { useContext } from "react";

import { CartContext, type CartContextType } from "@/context/CartContext";

export function useCart(): CartContextType {
	const cartContext = useContext(CartContext);

	if (cartContext === undefined) {
		throw new Error("useCart must be used within a CartProvider");
	}

	return cartContext;
}
