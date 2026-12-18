"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/admin-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);

    if (res.ok) {
      router.push("/admin");
    } else {
      setError("Incorrect admin password.");
    }
  }

  return (
    <main className="min-h-[calc(100vh-65px)] bg-[#FFFBF5] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 sm:p-10 shadow-[0_14px_40px_rgba(38,19,11,0.08)] border border-[#E8D5C4]">
        <div className="text-center mb-7">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] text-3xl mb-3">
            👩‍🍳
          </div>
          <p className="font-cursive text-3xl font-bold text-[#B84316]">
            Kitchen Access
          </p>
          <h1 className="font-heading text-2xl font-extrabold text-[#26130B] -mt-1">
            Admin Login
          </h1>
          <p className="text-xs text-[#6E4E3D] mt-1.5">
            Enter your bakery password to manage cookies &amp; orders.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold text-[#4E3224] mb-1.5"
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#DFCBB8] bg-[#FFFBF5] px-3.5 py-2.5 text-sm text-[#26130B] placeholder-[#8C6D5C] outline-none focus:border-[#C84B1D] focus:ring-2 focus:ring-[#C84B1D]/20"
              required
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition py-3 text-sm font-bold text-white shadow-md disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Signing in..." : "Enter Kitchen"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#6E4E3D]">
          <Link href="/login" className="font-semibold hover:text-[#C84B1D] underline">
            ← Back to customer login
          </Link>
        </p>
      </div>
    </main>
  );
}