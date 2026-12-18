"use client";

import { useState } from "react";
import { useCart } from "./CartContext";

export default function QuickAddButton({ slug }: { slug: string }) {
  const { items, add } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const qty = items[slug] ?? 0;

  function handleAdd() {
    add(slug);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 900);
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      className={`flex-1 rounded-full px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition shadow-sm cursor-pointer ${
        justAdded
          ? "bg-[#1F6E4A]"
          : "bg-[#C84B1D] hover:bg-[#A63A12] active:scale-95"
      }`}
    >
      {justAdded
        ? "✓ Added!"
        : qty > 0
        ? `Add +1 (${qty})`
        : "Add to Cart"}
    </button>
  );
}