"use client";

import { useCart } from "./CartContext";

export default function AddToCartButton({ slug }: { slug: string }) {
  const { add } = useCart();
  return (
    <button
      onClick={() => add(slug)}
      className="px-6 py-3 rounded-full bg-amber-900 text-white hover:bg-amber-800"
    >
      Add to cart
    </button>
  );
}