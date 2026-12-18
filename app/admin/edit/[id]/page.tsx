"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [form, setForm] = useState({
    name: "", slug: "", tagline: "", description: "", price: 0, emoji: "", ingredients: "",
  });
  const [loading, setLoading] = useState(true);

useEffect(() => {
  fetch(`/api/products/${id}`)
    .then((res) => res.json())
    .then((data) => {
      setForm({
        name: data.name, slug: data.slug, tagline: data.tagline ?? "",
        description: data.description ?? "", price: data.price,
        emoji: data.emoji ?? "", ingredients: data.ingredients ?? "",
      });
      setLoading(false);
    });
}, [id]);

async function handleSave(e: React.FormEvent) {
  e.preventDefault();
  await fetch(`/api/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });
  router.push("/admin");
}

  if (loading) return <p className="p-8">Loading…</p>;

  return (
    <main className="max-w-lg mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold mb-6">Edit cookie</h1>
      <form onSubmit={handleSave} className="space-y-3">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="w-full border rounded-lg px-3 py-2" />
        <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="Slug (url-friendly-name)" className="w-full border rounded-lg px-3 py-2" />
        <input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} placeholder="Tagline" className="w-full border rounded-lg px-3 py-2" />
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} className="w-full border rounded-lg px-3 py-2" />
        <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="Price" className="w-full border rounded-lg px-3 py-2" />
        <input value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} placeholder="Emoji" className="w-full border rounded-lg px-3 py-2" />
        <input value={form.ingredients} onChange={(e) => setForm({ ...form, ingredients: e.target.value })} placeholder="Ingredients, comma separated" className="w-full border rounded-lg px-3 py-2" />
        <button className="w-full px-6 py-3 rounded-full bg-amber-900 text-white hover:bg-amber-800">
          Save changes
        </button>
      </form>
    </main>
  );
}