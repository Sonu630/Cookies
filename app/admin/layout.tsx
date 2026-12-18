"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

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

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/admin-logout", { method: "POST" });
    } catch {
      // redirect even if network hiccups
    }
    window.location.href = "/admin-login";
  }

  const isOrders = pathname.startsWith("/admin/orders");
  const isCookies = !isOrders;

  const navItems = [
    { href: "/admin", label: "Cookies", active: isCookies },
    { href: "/admin/orders", label: "Orders", active: isOrders },
  ];

  return (
    <div className="min-h-screen bg-[#FFFBF5]">
      <header className="sticky top-0 z-30 bg-[#26130B]/96 backdrop-blur-md text-[#FFFBF5] border-b border-[#3D2115] shadow-[0_8px_28px_rgba(38,19,11,0.18)]">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 lg:h-[84px] flex items-center justify-between gap-3 lg:gap-6">
          {/* Brand + Admin Badge */}
          <Link
            href="/admin"
            className="flex items-center gap-2.5 lg:gap-3 min-w-0 shrink-0 group"
          >
            {logoError ? (
              <span className="flex h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full bg-[#3A1E12] border border-[#543020] text-lg">
                🍪
              </span>
            ) : (
              <img
                src="/logo.png"
                alt="Crumb. Cookies Admin"
                onError={() => setLogoError(true)}
                className="h-8 w-8 sm:h-10 sm:w-10 lg:h-11 lg:w-11 shrink-0 rounded-full object-cover border border-[#543020] group-hover:scale-105 transition-transform"
              />
            )}
            <div className="flex items-center gap-2 lg:gap-2.5 leading-none whitespace-nowrap">
              <span className="font-cursive text-2xl sm:text-3xl lg:text-[38px] font-bold text-[#FFFBF5] tracking-normal">
                Crumb.
              </span>
              <span className="rounded-full bg-[#C84B1D]/20 border border-[#C84B1D]/45 px-2.5 lg:px-3 py-1 text-[10px] lg:text-[11px] font-bold uppercase tracking-[0.12em] text-[#F6B592]">
                Kitchen Admin
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#361C11] border border-[#4D2A1B] p-1.5 shrink-0">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-heading px-5 lg:px-6 py-2 rounded-full text-sm lg:text-[15px] font-semibold tracking-tight whitespace-nowrap transition ${
                  item.active
                    ? "bg-[#C84B1D] text-white shadow-sm"
                    : "text-[#DFCBB8] hover:text-white hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2.5 lg:gap-3 shrink-0">
            <Link
              href="/"
              className="rounded-full border border-[#5B3625] bg-[#361C11] hover:bg-[#462517] px-4 lg:px-5 py-2.5 text-xs lg:text-[13px] font-bold text-[#F3DEC8] whitespace-nowrap transition"
            >
              View Store ↗
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="rounded-full bg-white/10 hover:bg-[#C84B1D] border border-white/15 hover:border-[#C84B1D] px-4 lg:px-5 py-2.5 text-xs lg:text-[13px] font-bold text-white whitespace-nowrap transition disabled:opacity-50 cursor-pointer"
            >
              {loggingOut ? "Signing out..." : "Log out"}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle admin menu"
            aria-expanded={menuOpen}
            className="md:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-[#361C11] border border-[#543020] text-[#FFFBF5] hover:bg-[#462517] transition cursor-pointer"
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

        {/* Floating Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden absolute left-3 right-3 sm:left-auto sm:right-6 sm:w-80 top-full mt-2 z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-3xl border border-[#4D2A1B] bg-[#211009]/98 backdrop-blur-md p-3.5 sm:p-4 space-y-3 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
            <nav className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 font-heading text-base font-bold transition ${
                    item.active
                      ? "bg-[#C84B1D] text-white"
                      : "text-[#EAD8C5] hover:bg-[#361C11]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#3D2115] grid grid-cols-2 gap-2.5">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="text-center rounded-full border border-[#543020] bg-[#361C11] hover:bg-[#462517] py-2.5 text-xs font-bold text-[#F3DEC8] transition"
              >
                View Store ↗
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-full bg-white/10 hover:bg-[#C84B1D] border border-white/15 py-2.5 text-xs font-bold text-white transition disabled:opacity-50 cursor-pointer"
              >
                {loggingOut ? "Signing out..." : "Log out"}
              </button>
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="md:hidden fixed inset-0 z-20 bg-black/30 backdrop-blur-[1px]"
        />
      )}

      {children}
    </div>
  );
}