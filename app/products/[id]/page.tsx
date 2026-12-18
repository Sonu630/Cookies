import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AddToCartButton from "@/app/components/AddToCartButton";
import CookieVisual from "@/app/components/CookieVisual";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!id) notFound();

  const product = await prisma.product.findFirst({
    where: {
      OR: [{ slug: id }, { id }],
    },
  });
  if (!product) notFound();

  const ingredientList = (product.ingredients || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6E4E3D] hover:text-[#C84B1D] transition mb-8"
      >
        ← Back to all cookies
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center rounded-[2rem] bg-white border border-[#E8D5C4] p-6 sm:p-10 shadow-[0_10px_36px_rgba(38,19,11,0.06)]">
        {/* Visual Showcase */}
        <div className="flex items-center justify-center h-72 sm:h-96 rounded-3xl bg-gradient-to-br from-[#F8EFE4] to-[#F1DFCA] overflow-hidden">
          <CookieVisual
            value={product.emoji}
            alt={product.name}
            emojiClassName="text-[8rem] drop-shadow-sm"
          />
        </div>

        {/* Details */}
        <div>
          <span className="font-cursive text-2xl font-bold text-[#B84316]">
            Baked Fresh Daily
          </span>

          <h1 className="font-heading mt-1 text-3xl sm:text-4xl font-extrabold text-[#26130B]">
            {product.name}
          </h1>

          {product.tagline && (
            <p className="font-heading italic mt-1.5 text-base font-semibold text-[#B84316]">
              {product.tagline}
            </p>
          )}

          <p className="mt-4 text-sm sm:text-base text-[#4E3224] leading-relaxed">
            {product.description ||
              "Handcrafted in small batches with brown butter and premium ingredients."}
          </p>

          {ingredientList.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6E4E3D] mb-2.5">
                What&apos;s Inside
              </h3>
              <div className="flex flex-wrap gap-2">
                {ingredientList.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#FFFBF5] border border-[#E8D5C4] px-3 py-1 text-xs font-semibold text-[#4E3224]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-[#E8D5C4] flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#6E4E3D]">
                Price per box
              </p>
              <p className="font-heading text-3xl font-extrabold text-[#26130B]">
                ₹{product.price}
              </p>
            </div>
            <AddToCartButton slug={product.slug} />
          </div>
        </div>
      </div>
    </main>
  );
}