import type { Metadata } from "next";
import {
  Dancing_Script,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/app/components/CartContext";
import Header from "./components/Header";

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-cursive",
  weight: ["600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Crumb. Cookies — Small-Batch Freshly Baked Cookies",
  description:
    "Warm, gooey brown-butter cookies baked fresh daily and delivered straight to your door.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dancingScript.variable} ${playfair.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#26130B]">
        <CartProvider>
          <Header />
          <div className="flex-1">{children}</div>
          <footer className="border-t border-[#EAD8C5] bg-[#F7EDE1] py-8 mt-16">
            <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6E4E3D]">
              <p className="font-cursive text-2xl font-bold text-[#26130B]">
                🍪 Crumb. Cookies
              </p>
              <p className="font-medium">
                Baked fresh daily in small batches · Cash on Delivery available
              </p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}