"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type CartContextValue = {
  items: Record<string, number>;
  add: (slug: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "crumb-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    // 1. Load local cart immediately
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }

    // 2. If logged in, load the saved cart from the database
    fetch("/api/cart")
      .then((res) => res.json())
      .then((data) => {
        if (data.loggedIn) {
          setLoggedIn(true);
          setItems(data.items ?? {});
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.items ?? {}));
        }
      })
      .catch(() => {});
  }, []);

  function persist(next: Record<string, number>) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    if (loggedIn) {
      fetch("/api/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: next }),
      }).catch(() => {});
    }
  }

  function add(slug: string) {
    setItems((prev) => {
      const next = { ...prev, [slug]: (prev[slug] ?? 0) + 1 };
      persist(next);
      return next;
    });
  }

  function clear() {
    setItems({});
    persist({});
  }

  return (
    <CartContext.Provider value={{ items, add, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}