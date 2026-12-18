import crypto from "node:crypto";
import { cookies } from "next/headers";

const SECRET = process.env.AUTH_SECRET || "dev-fallback-secret-change-in-prod";
export const SESSION_COOKIE = "user_session";
export const ONE_DAY_SECONDS = 60 * 60 * 24; // 24 hours

export function normalizeIndianPhone(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  // Accept 10-digit Indian mobile numbers (or 91 + 10 digits)
  const tenDigits =
    digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;

  if (!/^[6-9]\d{9}$/.test(tenDigits)) return null;
  return `+91${tenDigits}`;
}

export function hashOtp(phone: string, otp: string): string {
  return crypto
    .createHmac("sha256", SECRET)
    .update(`${phone}:${otp}`)
    .digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function signSession(payload: { userId: string; phone: string }): string {
  const fullPayload = {
    ...payload,
    exp: Date.now() + ONE_DAY_SECONDS * 1000,
  };
  const data = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export function verifySession(
  token: string
): { userId: string; phone: string } | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [data, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", SECRET)
    .update(data)
    .digest("base64url");

  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return { userId: parsed.userId, phone: parsed.phone };
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySession(token);
}