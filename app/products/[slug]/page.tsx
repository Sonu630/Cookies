import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/app/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) notFound();

  return (
    <main className="max-w-xl mx-auto px-6 py-12 text-center">
      <div className="text-7xl mb-4">{product.emoji}</div>
      <h1 className="text-3xl font-bold">{product.name}</h1>
      <p className="text-gray-500">{product.tagline}</p>
      <p className="mt-4">{product.description}</p>

      <h3 className="font-semibold mt-6">Ingredients</h3>
      <p className="text-sm text-gray-600">{product.ingredients}</p>

      <h2 className="text-2xl font-bold mt-6">₹{product.price}</h2>
      <div className="mt-4">
        <AddToCartButton slug={product.slug} />
      </div>
    </main>
  );
}