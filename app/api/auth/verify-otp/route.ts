import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import {
  hashOtp,
  normalizeIndianPhone,
  ONE_DAY_SECONDS,
  safeEqual,
  SESSION_COOKIE,
  signSession,
} from "@/lib/auth";

function sanitizeCart(input: unknown): Record<string, number> {
  if (!input || typeof input !== "object") return {};
  const clean: Record<string, number> = {};
  for (const [slug, qty] of Object.entries(input as Record<string, unknown>)) {
    const n = Number(qty);
    if (typeof slug === "string" && Number.isInteger(n) && n > 0) {
      clean[slug] = n;
    }
  }
  return clean;
}

export async function POST(request: Request) {
  const { phone: rawPhone, otp, guestCart } = await request.json();
  const phone = normalizeIndianPhone(String(rawPhone ?? ""));
  const code = String(otp ?? "").trim();

  if (!phone || !/^\d{6}$/.test(code)) {
    return NextResponse.json(
      { error: "Invalid mobile number or 6-digit OTP." },
      { status: 400 }
    );
  }

  const record = await prisma.otp.findFirst({
    where: { phone },
    orderBy: { createdAt: "desc" },
  });

  if (!record || record.expiresAt < new Date()) {
    return NextResponse.json(
      { error: "OTP expired. Please request a new one." },
      { status: 400 }
    );
  }

  if (record.attempts >= 5) {
    await prisma.otp.deleteMany({ where: { phone } });
    return NextResponse.json(
      { error: "Too many wrong attempts. Request a new OTP." },
      { status: 429 }
    );
  }

  const incomingHash = hashOtp(phone, code);
  if (!safeEqual(incomingHash, record.codeHash)) {
    await prisma.otp.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    return NextResponse.json({ error: "Incorrect OTP." }, { status: 400 });
  }

  await prisma.otp.deleteMany({ where: { phone } });

  // Merge guest cart (chosen before login) with any saved cart in the DB
  const cleanGuestCart = sanitizeCart(guestCart);
  const existingUser = await prisma.user.findUnique({ where: { phone } });
  const savedCart = existingUser
    ? sanitizeCart(JSON.parse(existingUser.cart || "{}"))
    : {};

  const mergedCart: Record<string, number> = { ...savedCart };
  for (const [slug, qty] of Object.entries(cleanGuestCart)) {
    mergedCart[slug] = (mergedCart[slug] ?? 0) + qty;
  }

  const user = await prisma.user.upsert({
    where: { phone },
    update: { cart: JSON.stringify(mergedCart) },
    create: { phone, cart: JSON.stringify(mergedCart) },
  });

  const token = signSession({ userId: user.id, phone: user.phone });
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ONE_DAY_SECONDS, // Stays logged in for 1 day
  });
  cookieStore.delete("guest_mode");

  return NextResponse.json({
    success: true,
    user: { id: user.id, phone: user.phone },
    cart: mergedCart,
  });
}