import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashOtp, normalizeIndianPhone } from "@/lib/auth";
import { sendOtpSms } from "@/lib/sms";

export async function POST(request: Request) {
  const { phone: rawPhone } = await request.json();
  const phone = normalizeIndianPhone(String(rawPhone ?? ""));

  if (!phone) {
    return NextResponse.json(
      { error: "Enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }

  // Cooldown: block resending within 30 seconds
  const recent = await prisma.otp.findFirst({
    where: {
      phone,
      createdAt: { gt: new Date(Date.now() - 30 * 1000) },
    },
  });

  if (recent) {
    return NextResponse.json(
      { error: "Please wait 30 seconds before requesting another OTP." },
      { status: 429 }
    );
  }

  const otp = crypto.randomInt(100000, 1000000).toString();
  const codeHash = hashOtp(phone, otp);
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

  // Replace any older unused OTPs for this number
  await prisma.otp.deleteMany({ where: { phone } });
  await prisma.otp.create({
    data: { phone, codeHash, expiresAt },
  });

  await sendOtpSms(phone, otp);

  return NextResponse.json({ success: true, phone });
}