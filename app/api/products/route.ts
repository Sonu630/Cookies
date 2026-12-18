import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET /api/products — list all cookies
export async function GET() {
  const products = await prisma.product.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(products);
}

// POST /api/products — add a new cookie
export async function POST(request: Request) {
  const body = await request.json();
  const product = await prisma.product.create({
    data: {
      slug: body.slug,
      name: body.name,
      tagline: body.tagline ?? "",
      description: body.description ?? "",
      price: Number(body.price),
      emoji: body.emoji ?? "🍪",
      ingredients: body.ingredients ?? "",
    },
  });
  return NextResponse.json(product);
}