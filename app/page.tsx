import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CookieVisual from "./components/CookieVisual";
import QuickAddButton from "./components/QuickAddButton";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { name: "asc" },
  });

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 space-y-16 bg-[#FFFBF5]">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#FBEBD7] via-[#FFF5E9] to-[#F5DCBF] border border-[#E5CCB0] px-8 py-14 sm:px-14 sm:py-20 text-center shadow-[0_14px_40px_rgba(38,19,11,0.07)]">
        <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#E5CCB0] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#5C3A28] shadow-sm">
          ✨ Fresh out of the oven · Small-batch bakery
        </span>

        <p className="font-cursive text-3xl sm:text-4xl font-bold text-[#B84316] mt-6">
          Baked warm every morning
        </p>

        <h1 className="font-heading mt-2 text-4xl sm:text-6xl font-extrabold tracking-tight text-[#26130B] leading-[1.1] max-w-2xl mx-auto">
          Crisp edges, molten centres,{" "}
          <span className="italic font-semibold text-[#B84316]">
            zero shortcuts.
          </span>
        </h1>

        <p className="mt-5 text-sm sm:text-base text-[#4E3224] max-w-lg mx-auto leading-relaxed font-medium">
          Hand-rolled brown butter cookies loaded with real couverture chocolate
          and flaky sea salt—baked the morning your box goes out.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#menu"
            className="rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition px-8 py-3.5 text-sm font-bold text-white shadow-md"
          >
            Explore Today&apos;s Menu
          </a>
          <Link
            href="/cart"
            className="rounded-full bg-white hover:bg-[#FFF9F2] border-2 border-[#D4B494] transition px-8 py-3.5 text-sm font-bold text-[#26130B] shadow-sm"
          >
            View Your Box
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs sm:text-sm font-semibold text-[#5C3A28]">
          <span>🧈 100% Real Brown Butter</span>
          <span>🚚 Free Delivery Above ₹999</span>
          <span>💵 Cash on Delivery</span>
        </div>
      </section>

      {/* Product Grid */}
      <section id="menu" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <p className="font-cursive text-2xl sm:text-3xl font-bold text-[#B84316]">
              Today&apos;s Fresh Batch
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#26130B] -mt-1">
              Signature Flavors
            </h2>
          </div>
          <p className="text-sm font-medium text-[#6E4E3D]">
            {products.length} handcrafted{" "}
            {products.length === 1 ? "flavor" : "flavors"} available now
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {products.map((product) => (
            <div
  key={product.id}
  className="group flex flex-col justify-between rounded-3xl bg-white border border-[#E8D5C4] p-5 shadow-[0_8px_28px_rgba(38,19,11,0.05)] hover:shadow-[0_14px_36px_rgba(38,19,11,0.1)] hover:-translate-y-0.5 transition-all"
>
  {/* Clickable Image & Info -> Product Details */}
  <Link href={`/products/${product.slug}`} className="block">
    <div className="flex items-center justify-center h-48 rounded-2xl bg-[#F8EFE4] overflow-hidden">
      <CookieVisual
        value={product.emoji}
        alt={product.name}
        emojiClassName="text-7xl group-hover:scale-110 transition-transform duration-200"
        imgClassName="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
    </div>

    <div className="mt-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-heading text-lg font-extrabold text-[#26130B] group-hover:text-[#B84316] transition leading-snug">
          {product.name}
        </h3>
        <span className="shrink-0 rounded-full bg-[#F8EFE4] border border-[#E8D5C4] px-3 py-0.5 text-sm font-bold text-[#26130B]">
          ₹{product.price}
        </span>
      </div>

      {product.tagline && (
        <p className="mt-1.5 text-xs text-[#6E4E3D] line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>
      )}
    </div>
  </Link>

  {/* Action Buttons */}
  <div className="mt-5 pt-4 border-t border-[#F2E7DC] flex items-center gap-2.5">
    <Link
      href={`/products/${product.slug}`}
      className="rounded-full border border-[#DFCBB8] bg-[#FFFBF5] hover:bg-[#F8EFE4] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4E3224] transition text-center"
    >
      Details
    </Link>
    <QuickAddButton slug={product.slug} />
  </div>
</div>
          ))}
        </div>
      </section>

      {/* Craft Highlights */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {[
          {
            icon: "🔥",
            title: "Baked to Order",
            desc: "Never frozen or shelved. Every batch hits the oven after your order lands.",
          },
          {
            icon: "🍫",
            title: "Real Chocolate Chunks",
            desc: "Hand-chopped dark chocolate bars that melt into puddles instead of waxy chips.",
          },
          {
            icon: "📦",
            title: "Gift-Ready Boxes",
            desc: "Packed warm in crisp bakery boxes with reheating notes for gooey goodness.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-3xl bg-white border border-[#E8D5C4] p-6 shadow-sm"
          >
            <div className="text-2xl mb-3">{item.icon}</div>
            <h3 className="font-heading text-xl font-bold text-[#26130B]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#5C3A28] leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </section>
    </main>
  );
}