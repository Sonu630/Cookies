"use client";

import Link from "next/link";
import { useCart } from "./CartContext";

export default function Header() {
  const { items } = useCart();
  const count = Object.values(items).reduce((sum, n) => sum + n, 0);

  return (
    <header className="flex justify-between items-center px-6 py-4 border-b">
      <Link href="/" className="font-bold text-xl">
        Crumb.
      </Link>
      <Link href="/cart">Cart {count > 0 && `(${count})`}</Link>
    </header>
  );
}