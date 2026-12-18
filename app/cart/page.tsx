"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartContext";



type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  emoji: string;
};

function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function CartPage() {
  const { items } = useCart();
  const [allProducts, setAllProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);
  const [ordered, setOrdered] = useState(false);

useEffect(() => {
  fetch("/api/products")
    .then((res) => res.json())
    .then((data: Product[]) => {
      const map: Record<string, Product> = {};
      data.forEach((p) => { map[p.slug] = p; });
      setAllProducts(map);
      setLoading(false);
    });
}, []);

  const lines = Object.entries(items)
    .map(([slug, qty]) => ({ product: allProducts[slug], qty }))
    .filter((l) => l.product);

  const total = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);

  async function handleCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const order = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      items: lines.map((l) => ({ name: l.product.name, qty: l.qty })),
      total,
    };

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });

    if (res.ok) {
      setOrdered(true);
    } else {
      alert("Something went wrong placing your order. Please try again.");
    }
  }

  if (loading) {
    return <main className="p-8 text-center">Loading your cart…</main>;
  }

 if (ordered) {
  return (
    <main className="max-w-xl mx-auto px-6 py-12 text-center">
      <h1 className="text-2xl font-bold">Order placed! 🎉</h1>
      <p className="text-gray-500 mt-2">
        Pay in cash when it arrives. We&apos;ll bake it fresh and get it to you soon.
      </p>
      <Link href="/" className="text-amber-700 underline mt-4 inline-block">
        Back to shop
      </Link>
    </main>
  );
}

  if (lines.length === 0) {
    return (
      <main className="max-w-xl mx-auto px-6 py-12 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link href="/" className="text-amber-700 underline">
          Browse cookies
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-6">Your cart</h1>

      {lines.map(({ product, qty }) => (
        <div key={product.slug} className="flex justify-between py-3 border-b">
          <span>
            {product.emoji} {product.name} × {qty}
          </span>
          <strong>{formatPrice(product.price * qty)}</strong>
        </div>
      ))}

      <h2 className="text-xl font-bold mt-6">Total: {formatPrice(total)}</h2>

      <form onSubmit={handleCheckout} className="mt-8 space-y-3">
        <h3 className="font-semibold">Delivery details</h3>
        <input
          required
          name="name"
          placeholder="Full name"
          className="w-full border rounded-lg px-3 py-2"
        />
        <input
          required
          type="tel"
          name="phone"
          placeholder="Phone number"
          className="w-full border rounded-lg px-3 py-2"
        />
        <textarea
          required
          name="address"
          placeholder="Delivery address"
          rows={3}
          className="w-full border rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          className="w-full px-6 py-3 rounded-full bg-amber-900 text-white hover:bg-amber-800"
        >
          Place order
        </button>
      </form>
    </main>
  );
}