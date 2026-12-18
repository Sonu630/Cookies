import "dotenv/config";
import dns from "node:dns";
import net from "node:net";
import { PrismaClient } from "../lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

dns.setDefaultResultOrder("ipv4first");
net.setDefaultAutoSelectFamily(false);

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});
const prisma = new PrismaClient({ adapter });


async function main() {
  await prisma.product.createMany({
    data: [
      {
        slug: "classic-choc-chip",
        name: "Classic Choc Chip",
        tagline: "Crisp edges, gooey centre",
        description: "Brown butter dough loaded with dark chocolate chunks and sea salt.",
        price: 399,
        emoji: "🍪",
        ingredients: "Wheat flour, Brown butter, Dark chocolate, Brown sugar, Sea salt",
      },
      {
        slug: "double-chocolate-fudge",
        name: "Double Chocolate Fudge",
        tagline: "For serious chocolate lovers",
        description: "Rich cocoa dough with molten chocolate chips.",
        price: 449,
        emoji: "🍫",
        ingredients: "Wheat flour, Cocoa, Dark chocolate, Butter, Cane sugar",
      },
      {
        slug: "oatmeal-raisin",
        name: "Oatmeal Raisin",
        tagline: "Chewy, cinnamon-spiced comfort",
        description: "Rolled oats, plump raisins and a hint of cinnamon in a soft, chewy cookie.",
        price: 349,
        emoji: "🌾",
        ingredients: "Rolled oats, Raisins, Wheat flour, Butter, Cinnamon",
      },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });