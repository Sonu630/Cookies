import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Crumb. Cookies</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="border rounded-2xl p-6 text-center hover:shadow-md transition"
          >
            <div className="text-5xl mb-2">{product.emoji}</div>
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.tagline}</p>
            <strong className="block mt-2">₹{product.price}</strong>
          </Link>
        ))}
      </div>
    </main>
  );
}