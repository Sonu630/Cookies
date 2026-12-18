"use client";

import { useState } from "react";
import { useCart } from "./CartContext";

export default function AddToCartButton({ slug }: { slug: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  function handleClick() {
    add(slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 shadow-md cursor-pointer active:scale-95 ${
        added
          ? "bg-[#1F6E4A] text-white"
          : "bg-[#C84B1D] hover:bg-[#A63A12] text-white"
      }`}
    >
      {added ? "Added to your box ✓" : "Add to box 🍪"}
    </button>
  );
}