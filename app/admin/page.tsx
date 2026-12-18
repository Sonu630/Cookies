"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CookieVisual from "../components/CookieVisual";

type Product = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  emoji: string;
};

const EMPTY_FORM = {
  name: "",
  slug: "",
  tagline: "",
  description: "",
  price: "",
  emoji: "🍪",
  ingredients: "",
};

export default function AdminPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  async function loadProducts() {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function handleNameChange(name: string) {
    const autoSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-");
    setForm((prev) => ({ ...prev, name, slug: autoSlug }));
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
      }),
    });
    setSaving(false);

    if (res.ok) {
      setForm(EMPTY_FORM);
      setShowAddForm(false);
      loadProducts();
    } else {
      alert("Could not add cookie. Make sure the URL slug is unique.");
    }
  }

  async function handleDelete(id: string, name: string) {
    if (!confirm(`Remove "${name}" from the menu?`)) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    loadProducts();
  }

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-cursive text-3xl font-bold text-[#B84316]">
            Menu Manager
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26130B] -mt-1">
            Manage Cookies
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm((prev) => !prev)}
          className="rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition px-6 py-2.5 text-sm font-bold text-white shadow-md cursor-pointer"
        >
          {showAddForm ? "✕ Close Form" : "+ Add New Cookie"}
        </button>
      </div>

      {/* Add New Cookie Drawer */}
      {showAddForm && (
        <form
          onSubmit={handleAdd}
          className="mb-10 rounded-3xl bg-white border border-[#E8D5C4] p-6 sm:p-8 shadow-[0_10px_32px_rgba(38,19,11,0.06)] space-y-4"
        >
          <div className="flex items-center gap-4 pb-4 border-b border-[#EAD8C5]">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] overflow-hidden shrink-0">
              <CookieVisual
                value={form.emoji}
                alt={form.name || "Cookie preview"}
                emojiClassName="text-3xl"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#26130B]">
                Add a New Flavor
              </h2>
              <p className="text-xs text-[#6E4E3D]">
                Live preview updates as you enter an emoji or paste an image URL.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#4E3224] mb-1">
                Cookie Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Ragi Cookies"
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3224] mb-1">
                URL Slug * (short page path)
              </label>
              <input
                required
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="ragi-cookies"
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3224] mb-1">
                Price (₹) *
              </label>
              <input
                required
                type="number"
                min={1}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="449"
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3224] mb-1">
                Emoji or Image URL
              </label>
              <input
                value={form.emoji}
                onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                placeholder="🍪 or https://example.com/cookie.jpg"
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4E3224] mb-1">
              Short Tagline
            </label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              placeholder="Wholesome crispness with rich cocoa notes"
              className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4E3224] mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe the texture, chocolate, and flavor notes..."
              className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4E3224] mb-1">
              Ingredients (comma-separated)
            </label>
            <input
              value={form.ingredients}
              onChange={(e) =>
                setForm({ ...form, ingredients: e.target.value })
              }
              placeholder="Ragi flour, Brown butter, Jaggery, Dark chocolate"
              className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-full border border-[#DFCBB8] bg-white px-5 py-2.5 text-xs font-bold text-[#4E3224] hover:bg-[#F8EFE4] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#C84B1D] hover:bg-[#A63A12] px-6 py-2.5 text-xs font-bold text-white shadow-sm disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Saving..." : "Save Cookie"}
            </button>
          </div>
        </form>
      )}

      {/* Cookie List */}
      {loading ? (
        <p className="text-center py-12 text-[#6E4E3D] font-medium">
          Loading menu…
        </p>
      ) : products.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E8D5C4] p-12 text-center">
          <p className="text-4xl mb-2">🍪</p>
          <p className="font-heading text-xl font-bold text-[#26130B]">
            No cookies on the menu yet
          </p>
          <p className="text-sm text-[#6E4E3D] mt-1">
            Click &ldquo;+ Add New Cookie&rdquo; above to add your first flavor.
          </p>
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-[#E8D5C4] divide-y divide-[#EAD8C5] shadow-[0_8px_28px_rgba(38,19,11,0.05)] overflow-hidden">
          {products.map((p) => (
            <div
              key={p.id}
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 hover:bg-[#FFFBF5] transition"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] overflow-hidden shrink-0">
                  <CookieVisual
                    value={p.emoji}
                    alt={p.name}
                    emojiClassName="text-2xl"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-lg font-bold text-[#26130B] truncate">
                    {p.name}
                  </h3>
                  <p className="text-xs text-[#6E4E3D] truncate">
                    /{p.slug} {p.tagline ? `· ${p.tagline}` : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="rounded-full bg-[#F8EFE4] border border-[#E8D5C4] px-3.5 py-1 text-sm font-bold text-[#26130B]">
                  ₹{p.price}
                </span>
                <button
                  onClick={() => router.push(`/admin/edit/${p.id}`)}
                  className="rounded-full border border-[#DFCBB8] bg-white hover:bg-[#F8EFE4] px-4 py-1.5 text-xs font-bold text-[#26130B] transition cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id, p.name)}
                  className="rounded-full border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-1.5 text-xs font-bold text-red-700 transition cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}