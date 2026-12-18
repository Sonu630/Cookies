"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type CartContextValue = {
  items: Record<string, number>;
  add: (slug: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});

  function add(slug: string) {
    setItems((prev) => ({ ...prev, [slug]: (prev[slug] ?? 0) + 1 }));
  }

  return <CartContext.Provider value={{ items, add }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}