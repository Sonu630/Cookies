"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Order = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  address: string;
  items: { name: string; qty: number }[];
  total: number;
  payment_method: string;
};

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  fetch("/api/orders")
    .then((res) => res.json())
    .then((data) => {
      setOrders(data);
      setLoading(false);
    });
}, []);

  if (loading) return <p className="p-8">Loading orders…</p>;

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Orders</h1>
        <Link href="/admin" className="text-amber-700 underline">Manage cookies</Link>
      </div>

      {orders.length === 0 && <p className="text-gray-500">No orders yet.</p>}

      {orders.map((order) => (
        <div key={order.id} className="border rounded-xl p-4 mb-4">
          <div className="flex justify-between">
            <strong>{order.name}</strong>
            <span className="text-sm text-gray-500">
              {new Date(order.created_at).toLocaleString("en-IN")}
            </span>
          </div>
          <p className="text-sm text-gray-600">{order.phone}</p>
          <p className="text-sm text-gray-600">{order.address}</p>
          <ul className="mt-2 text-sm">
            {order.items.map((item, i) => (
              <li key={i}>{item.name} × {item.qty}</li>
            ))}
          </ul>
          <div className="flex justify-between mt-2 font-semibold">
            <span>Total: ₹{order.total}</span>
            <span className="uppercase text-xs bg-amber-100 px-2 py-1 rounded-full self-start">
              {order.payment_method ?? "cod"}
            </span>
          </div>
        </div>
      ))}
    </main>
  );
}
