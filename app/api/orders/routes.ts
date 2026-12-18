import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// POST /api/orders — customer places an order
export async function POST(request: Request) {
  const body = await request.json();
  const order = await prisma.order.create({
    data: {
      name: body.name,
      phone: body.phone,
      address: body.address,
      items: JSON.stringify(body.items),
      total: Number(body.total),
      paymentMethod: "cod",
    },
  });
  return NextResponse.json(order);
}

// GET /api/orders — admin views all orders
export async function GET() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });
  const parsed = orders.map((o) => ({ ...o, items: JSON.parse(o.items) }));
  return NextResponse.json(parsed);
}