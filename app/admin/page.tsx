"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  emoji: string;
};

export default function AdminPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
      loadProducts();
  }, []);

  async function loadProducts() {
  const res = await fetch("/api/products");
  setProducts(await res.json());
}

async function handleDelete(id: string) {
  if (!confirm("Delete this cookie?")) return;
  await fetch(`/api/products/${id}`, { method: "DELETE" });
  loadProducts();
}

async function handleAdd() {
  const name = prompt("Cookie name?");
  if (!name) return;
  const slug = name.toLowerCase().replace(/\s+/g, "-");
  const price = Number(prompt("Price (₹)?") ?? 0);
  const emoji = prompt("Emoji?") ?? "🍪";
  await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, slug, price, emoji, tagline: "", description: "", ingredients: "" }),
  });
  loadProducts();
}


  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manage cookies</h1>
        <button onClick={handleAdd} className="px-4 py-2 rounded-full bg-amber-900 text-white">
          + Add cookie
        </button>
      </div>
      {products.map((p) => (
        <div key={p.id} className="flex justify-between items-center py-3 border-b">
          <span>{p.emoji} {p.name} — ₹{p.price}</span>
          <div className="space-x-3">
            <button
              onClick={() => router.push(`/admin/edit/${p.id}`)}
              className="text-amber-700 underline"
            >
              Edit
            </button>
            <button onClick={() => handleDelete(p.id)} className="text-red-600 underline">
              Delete
            </button>
          </div>
        </div>
      ))}
    </main>
  );
}