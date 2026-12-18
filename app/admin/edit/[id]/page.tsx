"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

function makeSlug(name: string) {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-") || "cookie"
  );
}

function isImageUrl(value: string) {
  return (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("/")
  );
}

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const [form, setForm] = useState({
    name: "",
    tagline: "",
    description: "",
    price: "",
    emoji: "🍪",
    ingredients: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    fetch(`/api/products/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(`Failed to load cookie (${res.status})`);
        return res.json();
      })
      .then((data) => {
        setForm({
          name: data.name ?? "",
          tagline: data.tagline ?? "",
          description: data.description ?? "",
          price: data.price ? String(data.price) : "",
          emoji: data.emoji ?? "🍪",
          ingredients: data.ingredients ?? "",
        });
      })
      .catch((err) => {
        setError(err.message || "Could not load cookie.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        slug: makeSlug(form.name),
        price: Number(form.price),
      }),
    });
    setSaving(false);

    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not save changes.");
    }
  }

  if (loading) {
    return (
      <main className="max-w-xl mx-auto px-6 py-16 text-center text-[#6E4E3D] font-medium">
        Loading recipe…
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-10">
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E4E3D] hover:text-[#C84B1D] mb-6"
      >
        ← Back to Manage Cookies
      </Link>

      <div className="rounded-3xl bg-white border border-[#E8D5C4] p-6 sm:p-8 shadow-[0_10px_32px_rgba(38,19,11,0.06)]">
        <div className="flex items-center gap-4 mb-6 pb-5 border-b border-[#EAD8C5]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] overflow-hidden shrink-0">
            {isImageUrl(form.emoji) ? (
              <img
                src={form.emoji}
                alt={form.name || "Cookie preview"}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-3xl select-none">{form.emoji || "🍪"}</span>
            )}
          </div>
          <div>
            <p className="font-cursive text-2xl font-bold text-[#B84316]">
              Edit Recipe
            </p>
            <h1 className="font-heading text-2xl font-extrabold text-[#26130B] -mt-1">
              {form.name || "Untitled Cookie"}
            </h1>
          </div>
        </div>

        {error && (
          <p className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#4E3224] mb-1">
                Cookie Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Ragi Cookies"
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
                inputMode="numeric"
                min={1}
                placeholder="Enter amount"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
              />
            </div>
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

          <div>
            <label className="block text-xs font-bold text-[#4E3224] mb-1">
              Tagline
            </label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4E3224] mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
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
              className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] outline-none focus:border-[#C84B1D]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[#EAD8C5]">
            <Link
              href="/admin"
              className="rounded-full border border-[#DFCBB8] bg-white px-6 py-2.5 text-sm font-bold text-[#4E3224] hover:bg-[#F8EFE4]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-[#C84B1D] hover:bg-[#A63A12] px-7 py-2.5 text-sm font-bold text-white shadow-md disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}