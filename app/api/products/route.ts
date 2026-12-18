import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function makeSlug(name: string) {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-") || "cookie"
  );
}

// GET /api/products — list all cookies
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { name: "asc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to load products" },
      { status: 500 }
    );
  }
}

// POST /api/products — add a new cookie
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const price = Number(body.price);

    if (!name || !Number.isFinite(price) || price < 1) {
      return NextResponse.json(
        { error: "Valid cookie name and price are required" },
        { status: 400 }
      );
    }

    let slug = makeSlug(body.slug || name);
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const product = await prisma.product.create({
      data: {
        slug,
        name,
        tagline: String(body.tagline ?? "").trim(),
        description: String(body.description ?? "").trim(),
        price: Math.round(price),
        emoji: String(body.emoji ?? "").trim() || "🍪",
        ingredients: String(body.ingredients ?? "").trim(),
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}