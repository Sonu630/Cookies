"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "../components/CartContext";
import CookieVisual from "../components/CookieVisual";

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
  const { items, clear } = useCart();
  const [user, setUser] = useState<{ phone: string } | null>(null);
  const [allProducts, setAllProducts] = useState<Record<string, Product>>({});
  const [loading, setLoading] = useState(true);
  const [ordered, setOrdered] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/products")
        .then((res) => res.json())
        .catch(() => []),
      fetch("/api/auth/me")
        .then((res) => res.json())
        .catch(() => ({ user: null })),
    ]).then(([productsData, authData]) => {
      const map: Record<string, Product> = {};
      if (Array.isArray(productsData)) {
        (productsData as Product[]).forEach((p) => {
          map[p.slug] = p;
        });
      }
      setAllProducts(map);
      setUser(authData.user ?? null);
      setLoading(false);
    });
  }, []);

  const lines = Object.entries(items)
    .map(([slug, qty]) => ({ product: allProducts[slug], qty }))
    .filter((l) => l.product);

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 49;
  const total = subtotal + deliveryFee;

  async function handleCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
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
    setSubmitting(false);

    if (res.ok) {
      clear();
      setOrdered(true);
    } else {
      alert("Something went wrong placing your order. Please try again.");
    }
  }

  if (loading) {
    return (
      <main className="max-w-xl mx-auto px-6 py-20 text-center text-[#6E4E3D] font-medium">
        Warming up your cookie box…
      </main>
    );
  }

  if (ordered) {
    return (
      <main className="max-w-lg mx-auto px-6 py-16">
        <div className="rounded-3xl bg-white border border-[#E8D5C4] p-10 text-center shadow-[0_10px_36px_rgba(38,19,11,0.06)]">
          <div className="text-6xl mb-4">🎉</div>
          <p className="font-cursive text-3xl font-bold text-[#B84316]">
            Sweet choice!
          </p>
          <h1 className="font-heading text-3xl font-extrabold text-[#26130B] mt-1">
            Order Placed
          </h1>
          <p className="text-sm text-[#5C3A28] mt-2 leading-relaxed">
            Your batch is headed to the oven. Keep cash ready on delivery—we&apos;ll
            get it to you warm and fresh.
          </p>
          <Link
            href="/"
            className="mt-7 inline-block rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition px-7 py-3 text-sm font-bold text-white shadow-sm"
          >
            Back to Menu
          </Link>
        </div>
      </main>
    );
  }

  if (lines.length === 0) {
    return (
      <main className="max-w-lg mx-auto px-6 py-16">
        <div className="rounded-3xl bg-white border border-[#E8D5C4] p-10 text-center shadow-[0_10px_36px_rgba(38,19,11,0.06)]">
          <div className="text-6xl mb-4">🍪</div>
          <h1 className="font-heading text-2xl font-extrabold text-[#26130B]">
            Your cookie box is empty
          </h1>
          <p className="text-sm text-[#5C3A28] mt-2">
            Pick a few warm flavors to get started.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition px-7 py-3 text-sm font-bold text-white shadow-sm"
          >
            Browse Cookies
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <p className="font-cursive text-3xl font-bold text-[#B84316]">
        Almost ready to bake
      </p>
      <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26130B] mb-8 -mt-1">
        Your Cookie Box
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start">
        {/* Items Summary */}
        <div className="md:col-span-3 rounded-3xl bg-white border border-[#E8D5C4] p-6 shadow-[0_8px_28px_rgba(38,19,11,0.05)]">
          <div className="divide-y divide-[#EAD8C5]">
            {lines.map(({ product, qty }) => (
              <div
                key={product.slug}
                className="flex items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] overflow-hidden shrink-0">
                    <CookieVisual
                      value={product.emoji}
                      alt={product.name}
                      emojiClassName="text-2xl"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-heading font-bold text-[#26130B] truncate">
                      {product.name}
                    </p>
                    <p className="text-xs font-medium text-[#6E4E3D]">
                      {formatPrice(product.price)} × {qty}
                    </p>
                  </div>
                </div>
                <strong className="text-sm font-bold text-[#26130B] shrink-0">
                  {formatPrice(product.price * qty)}
                </strong>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#EAD8C5] space-y-2 text-sm">
            <div className="flex justify-between text-[#5C3A28]">
              <span>Subtotal</span>
              <span className="font-medium">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#5C3A28]">
              <span>Delivery</span>
              <span>
                {deliveryFee === 0 ? (
                  <span className="text-[#1F6E4A] font-bold">Free</span>
                ) : (
                  formatPrice(deliveryFee)
                )}
              </span>
            </div>
            {deliveryFee > 0 && (
              <p className="text-xs font-semibold text-[#C84B1D] pt-1">
                Add {formatPrice(999 - subtotal)} more for free delivery!
              </p>
            )}
            <div className="flex justify-between text-lg font-bold text-[#26130B] pt-2 border-t border-[#EAD8C5]">
              <span>Total</span>
              <span className="font-heading text-xl">{formatPrice(total)}</span>
            </div>
          </div>
        </div>

        {/* Checkout Card */}
        <div className="md:col-span-2 rounded-3xl bg-white border border-[#E8D5C4] p-6 shadow-[0_8px_28px_rgba(38,19,11,0.05)]">
          {user ? (
            <form onSubmit={handleCheckout} className="space-y-4">
              <div>
                <h2 className="font-heading text-xl font-bold text-[#26130B]">
                  Delivery Details
                </h2>
                <p className="text-xs font-medium text-[#6E4E3D] mt-0.5">
                  Cash on Delivery · Signed in as {user.phone}
                </p>
              </div>

              <input
                required
                name="name"
                placeholder="Full name"
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] placeholder-[#8C6D5C] outline-none focus:border-[#C84B1D] focus:ring-2 focus:ring-[#C84B1D]/20"
              />
              <input
                required
                type="tel"
                name="phone"
                defaultValue={user.phone}
                placeholder="Phone number"
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] placeholder-[#8C6D5C] outline-none focus:border-[#C84B1D] focus:ring-2 focus:ring-[#C84B1D]/20"
              />
              <textarea
                required
                name="address"
                placeholder="Full delivery address & landmark"
                rows={3}
                className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] placeholder-[#8C6D5C] outline-none focus:border-[#C84B1D] focus:ring-2 focus:ring-[#C84B1D]/20"
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition py-3 text-sm font-bold text-white shadow-md disabled:opacity-50 cursor-pointer"
              >
                {submitting
                  ? "Placing Order..."
                  : `Place COD Order · ${formatPrice(total)}`}
              </button>
            </form>
          ) : (
            <div className="text-center py-4">
              <div className="text-3xl mb-3">🔐</div>
              <h2 className="font-heading text-xl font-bold text-[#26130B]">
                Almost there!
              </h2>
              <p className="text-xs text-[#5C3A28] mt-1.5 leading-relaxed">
                Verify your mobile number to place your order. Everything in
                your box stays saved.
              </p>
              <Link
                href="/login?next=/cart"
                className="mt-5 block w-full rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition py-3 text-sm font-bold text-white shadow-md"
              >
                Log in with Mobile
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}