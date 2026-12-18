import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const session = await getCurrentUser();
  if (!session) {
    return NextResponse.json({ loggedIn: false, items: {} });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { cart: true },
  });

  const items = user?.cart ? JSON.parse(user.cart) : {};
  return NextResponse.json({ loggedIn: true, items });
}

export async function PUT(request: Request) {
  const session = await getCurrentUser();
  if (!session) {
    return NextResponse.json({ error: "Not logged in" }, { status: 401 });
  }

  const { items } = await request.json();
  await prisma.user.update({
    where: { id: session.userId },
    data: { cart: JSON.stringify(items ?? {}) },
  });

  return NextResponse.json({ success: true });
}