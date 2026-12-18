"use client";

import { useEffect, useState } from "react";

type Order = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  address: string;
  items: { name: string; qty: number }[];
  total: number;
  paymentMethod?: string;
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-8">
        <p className="font-cursive text-3xl font-bold text-[#B84316]">
          Fresh Requests
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26130B] -mt-1">
          Incoming Orders
        </h1>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="rounded-3xl bg-white border border-[#E8D5C4] p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6E4E3D]">
            Total Orders
          </p>
          <p className="font-heading text-3xl font-extrabold text-[#26130B] mt-1">
            {orders.length}
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#E8D5C4] p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6E4E3D]">
            Total Revenue
          </p>
          <p className="font-heading text-3xl font-extrabold text-[#B84316] mt-1">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Orders List */}
      {loading ? (
        <p className="text-center py-12 text-[#6E4E3D] font-medium">
          Loading orders…
        </p>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl bg-white border border-[#E8D5C4] p-12 text-center">
          <p className="text-4xl mb-2">📦</p>
          <p className="font-heading text-xl font-bold text-[#26130B]">
            No orders yet
          </p>
          <p className="text-sm text-[#6E4E3D] mt-1">
            Customer orders will appear here the moment they check out.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl bg-white border border-[#E8D5C4] p-6 shadow-[0_6px_22px_rgba(38,19,11,0.05)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b border-[#EAD8C5]">
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#26130B]">
                    {order.name}
                  </h2>
                  <p className="text-sm font-medium text-[#5C3A28] mt-0.5">
                    📞 {order.phone}
                  </p>
                  <p className="text-sm text-[#6E4E3D] mt-0.5">
                    📍 {order.address}
                  </p>
                </div>

                <div className="text-right">
                  <span className="inline-block rounded-full bg-[#F8EFE4] border border-[#E8D5C4] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#B84316]">
                    {order.paymentMethod ?? "COD"}
                  </span>
                  {order.createdAt && (
                    <p className="text-xs text-[#6E4E3D] mt-1.5">
                      {new Date(order.createdAt).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                <ul className="space-y-1 text-sm text-[#4E3224]">
                  {(order.items ?? []).map((item, i) => (
                    <li key={i} className="font-medium">
                      🍪 {item.name}{" "}
                      <span className="text-[#B84316] font-bold">
                        × {item.qty}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="font-heading text-2xl font-extrabold text-[#26130B]">
                  ₹{order.total}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}