"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

// Subtle repeating bakery doodle background (cookies, milk, whisk, chocolate chips, sparkles)
const BAKERY_PATTERN_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180" fill="none">
  <!-- Whole cookie -->
  <circle cx="34" cy="36" r="15" fill="#F6E2CC" stroke="#C9A88A" stroke-width="1.4"/>
  <circle cx="29" cy="31" r="2" fill="#8C5B3C"/>
  <circle cx="39" cy="32" r="1.8" fill="#8C5B3C"/>
  <circle cx="33" cy="40" r="2" fill="#8C5B3C"/>
  <circle cx="40" cy="42" r="1.5" fill="#8C5B3C"/>

  <!-- Milk carton -->
  <g transform="translate(105, 16)" stroke="#C9A88A" stroke-width="1.3" fill="#FAF0E4">
    <path d="M6 10 L14 2 L26 10 Z"/>
    <rect x="6" y="10" width="20" height="24" rx="2"/>
    <line x1="16" y1="10" x2="16" y2="34"/>
    <text x="8" y="25" font-size="6" fill="#C9A88A" font-family="sans-serif" stroke="none">MILK</text>
  </g>

  <!-- Chocolate chip -->
  <path d="M80 78 C80 72 86 68 86 64 C88 68 94 72 94 78 C94 82 91 84 87 84 C83 84 80 82 80 78 Z" fill="#D5B499" stroke="#B68E6E" stroke-width="1.2"/>

  <!-- Bitten cookie -->
  <g transform="translate(132, 108)">
    <path d="M16 2 A14 14 0 1 0 28 22 A5 5 0 0 1 20 14 A5 5 0 0 1 16 2 Z" fill="#F6E2CC" stroke="#C9A88A" stroke-width="1.4"/>
    <circle cx="11" cy="14" r="1.8" fill="#8C5B3C"/>
    <circle cx="16" cy="22" r="1.8" fill="#8C5B3C"/>
    <circle cx="8" cy="21" r="1.4" fill="#8C5B3C"/>
  </g>

  <!-- Rolling pin -->
  <g transform="translate(22, 128) rotate(-18)" stroke="#C9A88A" stroke-width="1.3" fill="#F6E2CC">
    <rect x="10" y="6" width="32" height="10" rx="4"/>
    <rect x="2" y="9" width="8" height="4" rx="2"/>
    <rect x="42" y="9" width="8" height="4" rx="2"/>
  </g>

  <!-- Sparkles -->
  <path d="M72 28 L74 33 L79 35 L74 37 L72 42 L70 37 L65 35 L70 33 Z" fill="#E8C9A8"/>
  <path d="M158 68 L159.5 72 L163.5 73.5 L159.5 75 L158 79 L156.5 75 L152.5 73.5 L156.5 72 Z" fill="#E8C9A8"/>
  <path d="M106 146 L108 151 L113 153 L108 155 L106 160 L104 155 L99 153 L104 151 Z" fill="#E8C9A8"/>
  <circle cx="20" cy="88" r="2.2" fill="#E6C3A0"/>
  <circle cx="152" cy="158" r="2" fill="#E6C3A0"/>
</svg>
`);

function CookieMascot({ message }: { message: string }) {
  return (
    <div className="relative flex items-center justify-center mb-3">
      {/* Mascot SVG */}
      <svg
        width="96"
        height="104"
        viewBox="0 0 110 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Chef hat */}
        <path
          d="M34 33 C25 30 24 17 34 15 C37 7 50 6 56 12 C64 7 76 13 73 24 C81 27 78 36 69 36 Z"
          fill="#FFFFFF"
          stroke="#4A2C1D"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect
          x="35"
          y="32"
          width="34"
          height="9"
          rx="3"
          fill="#FFF8F0"
          stroke="#4A2C1D"
          strokeWidth="2.4"
        />

        {/* Cookie body */}
        <circle
          cx="52"
          cy="69"
          r="30"
          fill="#E5A567"
          stroke="#4A2C1D"
          strokeWidth="2.6"
        />
        {/* Inner subtle highlight */}
        <circle cx="48" cy="66" r="24" fill="#ECA968" opacity="0.55" />

        {/* Chocolate chips */}
        <circle cx="36" cy="54" r="4" fill="#5A301B" />
        <circle cx="67" cy="52" r="3.6" fill="#5A301B" />
        <circle cx="31" cy="74" r="3.2" fill="#5A301B" />
        <circle cx="69" cy="79" r="3.8" fill="#5A301B" />
        <circle cx="46" cy="89" r="3.4" fill="#5A301B" />

        {/* Left open eye */}
        <circle cx="43" cy="65" r="3.2" fill="#2D1810" />
        <circle cx="44" cy="64" r="1" fill="#FFFFFF" />

        {/* Right winking eye */}
        <path
          d="M57 65 Q61.5 60 66 65"
          stroke="#2D1810"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Rosy cheeks */}
        <ellipse cx="36" cy="71" rx="3.5" ry="2" fill="#E88B72" opacity="0.6" />
        <ellipse cx="67" cy="71" rx="3.5" ry="2" fill="#E88B72" opacity="0.6" />

        {/* Smile */}
        <path
          d="M46 73 Q52.5 80 59 73"
          stroke="#2D1810"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Arms */}
        <path
          d="M23 73 Q15 79 20 86"
          stroke="#4A2C1D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M80 73 Q89 72 93 65"
          stroke="#4A2C1D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Tiny cookie in hand */}
        <circle
          cx="95"
          cy="60"
          r="7.5"
          fill="#E5A567"
          stroke="#4A2C1D"
          strokeWidth="2"
        />
        <circle cx="93" cy="58" r="1.3" fill="#5A301B" />
        <circle cx="97" cy="61" r="1.3" fill="#5A301B" />
        <circle cx="94" cy="63" r="1.1" fill="#5A301B" />

        {/* Legs */}
        <path
          d="M43 99 L43 111 M43 111 L38 111"
          stroke="#4A2C1D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M61 99 L61 111 M61 111 L66 111"
          stroke="#4A2C1D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Speech bubble */}
      <div className="relative -ml-2 -mt-12 rounded-full border-2 border-[#4A2C1D] bg-white px-3.5 py-1.5 text-center text-xs font-medium leading-tight text-[#4A2C1D] shadow-sm">
        {message}
        <span className="absolute -bottom-1.5 left-3 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-[#4A2C1D] bg-white" />
      </div>
    </div>
  );
}

export default function LoginPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function handleSendOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Could not send OTP.");
      return;
    }

    setStep("otp");
    setCooldown(30);
  }

  async function handleVerifyOtp(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    let guestCart = {};
    try {
      const saved = localStorage.getItem("crumb-cart");
      if (saved) guestCart = JSON.parse(saved);
    } catch {
      // ignore storage errors
    }

    const res = await fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp, guestCart }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Verification failed.");
      return;
    }

    if (data.cart) {
      localStorage.setItem("crumb-cart", JSON.stringify(data.cart));
    }

    const nextPath =
      new URLSearchParams(window.location.search).get("next") || "/";
    window.location.href = nextPath;
  }



  return (
    <main
      className="min-h-[calc(100vh-65px)] flex items-center justify-center px-4 py-12"
      style={{
        backgroundColor: "#FFFBF5",
        backgroundImage: `url("data:image/svg+xml,${BAKERY_PATTERN_SVG}")`,
        backgroundRepeat: "repeat",
        backgroundSize: "180px 180px",
      }}
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-8 sm:p-10 shadow-[0_12px_40px_rgba(74,44,29,0.08)] border border-[#F3E6D8]">
        <CookieMascot
          message={
            step === "phone" ? "Ready for another batch?" : "Fresh OTP sent!"
          }
        />

        <div className="text-center mb-7">
          <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#2D1810]">
            Welcome Back, Smart Cookie!
          </h1>
          <p className="mt-1.5 text-sm text-[#7A6860]">
            {step === "phone"
              ? "Sign in with your mobile number to shop today's fresh flavors."
              : `Enter the 6-digit OTP sent to +91 ${phone}`}
          </p>
        </div>

        {step === "phone" ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-semibold text-[#4A2C1D] mb-1.5"
              >
                Mobile Number
              </label>
              <div className="flex items-center rounded-xl border border-[#E5D9CE] bg-white px-3.5 py-2.5 focus-within:border-[#D9632B] focus-within:ring-2 focus-within:ring-[#D9632B]/20 transition">
                {/* Phone icon */}
                <svg
                  className="h-4 w-4 text-[#8C7B73] mr-2 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" />
                </svg>
                <span className="text-sm font-medium text-[#7A6860] pr-2 mr-2 border-r border-[#E5D9CE]">
                  +91
                </span>
                <input
                  id="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder="98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  className="w-full text-sm text-[#2D1810] placeholder-[#B0A199] outline-none bg-transparent"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#7A6860]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Keeps you signed in for 24 hours
              </span>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 border border-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || phone.length !== 10}
              className="w-full rounded-xl bg-[#D9632B] hover:bg-[#C2531F] active:scale-[0.99] transition py-3 text-sm font-semibold text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Sending OTP..." : "Send OTP 🍪"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label
                htmlFor="otp"
                className="block text-xs font-semibold text-[#4A2C1D] mb-1.5"
              >
                6-Digit OTP
              </label>
              <div className="flex items-center rounded-xl border border-[#E5D9CE] bg-white px-3.5 py-2.5 focus-within:border-[#D9632B] focus-within:ring-2 focus-within:ring-[#D9632B]/20 transition">
                {/* Lock icon */}
                <svg
                  className="h-4 w-4 text-[#8C7B73] mr-2.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  id="otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="• • • • • •"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="w-full text-center text-lg font-semibold tracking-[0.4em] text-[#2D1810] placeholder-[#B0A199] outline-none bg-transparent"
                  autoFocus
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => {
                  setStep("phone");
                  setOtp("");
                  setError("");
                }}
                className="text-[#7A6860] hover:text-[#2D1810] underline cursor-pointer"
              >
                Change number
              </button>
              <button
                type="button"
                disabled={cooldown > 0 || loading}
                onClick={handleSendOtp}
                className="font-medium text-[#D9632B] hover:underline disabled:opacity-40 cursor-pointer"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
              </button>
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 border border-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full rounded-xl bg-[#D9632B] hover:bg-[#C2531F] active:scale-[0.99] transition py-3 text-sm font-semibold text-white shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? "Verifying..." : "Grab My Cookies 🍪"}
            </button>
          </form>
        )}

        {/* Divider */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#EFE6DD]" />
          <span className="text-xs text-[#9C8B82]">Or continue without signing in</span>
          <div className="h-px flex-1 bg-[#EFE6DD]" />
        </div>

        {/* Guest button styled like the secondary buttons in the mockup */}
        <a
  href="/api/auth/guest"
  className="block w-full text-center rounded-xl border border-[#E5D9CE] bg-white hover:bg-[#FFF9F2] transition py-2.5 text-sm font-medium text-[#4A2C1D]"
>
  Browse Cookies as Guest
</a>
        <p className="mt-6 text-center text-xs text-[#7A6860]">
          Store owner?{" "}
          <Link
            href="/admin-login"
            className="font-semibold text-[#D9632B] hover:underline"
          >
            Admin login
          </Link>
        </p>
      </div>
    </main>
  );
}