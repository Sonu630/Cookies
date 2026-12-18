"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartContext";

export default function Header() {
  const pathname = usePathname();
  const { items } = useCart();
  const [user, setUser] = useState<{ phone: string } | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const count = Object.values(items).reduce((sum, n) => sum + n, 0);
  const isAdminRoute = pathname.startsWith("/admin");

  useEffect(() => {
    setMenuOpen(false);
    if (isAdminRoute) return;

    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user ?? null))
      .catch(() => {});
  }, [isAdminRoute, pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const handleResize = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    mq.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      mq.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (isAdminRoute) return null;

  async function handleLogout() {
    try {
      localStorage.removeItem("crumb-cart");
    } catch {
      // ignore mobile storage restrictions
    }
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  }

  const navLinks = [
    { href: "/", label: "Shop Cookies" },
    { href: "/cart", label: "Your Box" },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 bg-[#FFFBF5]/94 backdrop-blur-md border-b border-[#EAD8C5] shadow-[0_6px_24px_rgba(38,19,11,0.05)]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 lg:h-[84px] flex items-center justify-between gap-3 lg:gap-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 lg:gap-3 min-w-0 shrink-0 group"
          >
            <span className="flex h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] text-xl lg:text-2xl shadow-xs group-hover:rotate-6 transition-transform">
              🍪
            </span>
            <div className="flex items-baseline gap-1.5 lg:gap-2 leading-none whitespace-nowrap">
              <span className="font-cursive text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#26130B] tracking-normal">
                Crumb.
              </span>
              <span className="font-heading italic text-xs sm:text-sm lg:text-[15px] font-semibold text-[#B84316] tracking-wide">
                Cookies
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#F8EFE4] border border-[#E6D2BE] p-1.5 shrink-0">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-heading px-5 lg:px-6 py-2 rounded-full text-sm lg:text-[15px] font-semibold tracking-tight whitespace-nowrap transition ${
                    isActive
                      ? "bg-white text-[#B84316] shadow-xs"
                      : "text-[#4E3224] hover:text-[#26130B] hover:bg-white/65"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 lg:gap-3 shrink-0">
            {/* Desktop Auth Controls */}
            <div className="hidden md:flex items-center gap-2.5">
              {user ? (
                <div className="flex items-center gap-2.5 rounded-full bg-[#F8EFE4] border border-[#E6D2BE] pl-3.5 pr-1.5 py-1">
                  <span className="max-w-[135px] truncate text-xs lg:text-[13px] font-semibold text-[#4E3224]">
                    {user.phone}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-full bg-white hover:bg-[#C84B1D] hover:text-white border border-[#E8D5C4] px-3.5 py-1.5 text-xs lg:text-[13px] font-bold text-[#B84316] whitespace-nowrap transition cursor-pointer"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition px-5 lg:px-6 py-2.5 text-xs lg:text-sm font-bold tracking-wide text-white whitespace-nowrap shadow-sm"
                >
                  Sign in
                </Link>
              )}
            </div>

            {/* Cart Button */}
            <Link
              href="/cart"
              aria-label="Open your cookie box"
              className="relative inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F8EFE4] border border-[#E2C8AE] px-3 sm:px-4 lg:px-5 h-9 sm:h-10 lg:h-11 text-[#26130B] transition shadow-xs"
            >
              <svg
                className="h-4 w-4 sm:h-5 sm:w-5 text-[#B84316] shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="hidden sm:inline font-heading text-sm lg:text-[15px] font-bold tracking-tight">
                Box
              </span>
              {count > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C84B1D] px-1.5 text-[11px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="md:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white border border-[#E5CCB0] text-[#26130B] hover:bg-[#F8EFE4] transition cursor-pointer"
            >
              {menuOpen ? (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Floating Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden absolute left-3 right-3 sm:left-auto sm:right-6 sm:w-80 top-full mt-2 z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-3xl border border-[#EAD8C5] bg-[#FFFBF5]/98 backdrop-blur-md p-3.5 sm:p-4 shadow-[0_18px_40px_rgba(38,19,11,0.16)]">
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 font-heading text-base font-bold transition ${
                      isActive
                        ? "bg-[#F8EFE4] text-[#B84316]"
                        : "text-[#26130B] hover:bg-[#F8EFE4]/70"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.href === "/cart" && count > 0 && (
                      <span className="rounded-full bg-[#C84B1D] px-2.5 py-0.5 font-sans text-xs font-bold text-white">
                        {count} {count === 1 ? "item" : "items"}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-3.5 pt-3.5 border-t border-[#EAD8C5]">
              {user ? (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F8EFE4] border border-[#E8D5C4] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#6E4E3D]">
                      Signed in
                    </p>
                    <p className="truncate text-sm font-bold text-[#26130B]">
                      {user.phone}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="shrink-0 rounded-full bg-white border border-[#DFCBB8] px-4 py-2 text-xs font-bold text-[#C84B1D] hover:bg-[#C84B1D] hover:text-white transition cursor-pointer"
                  >
                    Log out
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center rounded-full bg-[#C84B1D] hover:bg-[#A63A12] transition py-3 text-sm font-bold text-white shadow-sm"
                >
                  Sign in with Mobile 🍪
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="md:hidden fixed inset-0 z-20 bg-[#26130B]/20 backdrop-blur-[1px]"
        />
      )}
    </>
  );
}