export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  emoji: string;
  ingredients: string[];
};

export const products: Product[] = [
  {
    slug: "classic-choc-chip",
    name: "Classic Choc Chip",
    tagline: "Crisp edges, gooey centre",
    description: "Brown butter dough loaded with dark chocolate chunks and sea salt.",
    price: 399,
    emoji: "🍪",
    ingredients: ["Wheat flour", "Brown butter", "Dark chocolate", "Brown sugar", "Sea salt"],
  },
  {
    slug: "double-chocolate-fudge",
    name: "Double Chocolate Fudge",
    tagline: "For serious chocolate lovers",
    description: "Rich cocoa dough with molten chocolate chips.",
    price: 449,
    emoji: "🍫",
    ingredients: ["Wheat flour", "Cocoa", "Dark chocolate", "Butter", "Cane sugar"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}