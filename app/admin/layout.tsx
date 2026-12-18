"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin-logout", { method: "POST" });
    router.push("/admin-login");
  }

  return (
    <div>
      <div className="flex justify-between items-center px-6 py-3 bg-amber-900 text-white text-sm">
        <div className="space-x-4">
          <Link href="/admin">Cookies</Link>
          <Link href="/admin/orders">Orders</Link>
        </div>
        <button onClick={handleLogout} className="underline">
          Log out
        </button>
      </div>
      {children}
    </div>
  );
}