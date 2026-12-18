export async function sendOtpSms(phone: string, otp: string) {
  // Real SMS provider hook (example using 2Factor.in — handles Indian DLT templates out of the box):
  // if (process.env.TWOFACTOR_API_KEY) {
  //   const res = await fetch(
  //     `https://2factor.in/API/V1/${process.env.TWOFACTOR_API_KEY}/SMS/${phone}/${otp}/OTP1`
  //   );
  //   if (!res.ok) throw new Error("Failed to send SMS");
  //   return;
  // }

  // Development fallback — prints OTP in your terminal
  console.log("\n=================================");
  console.log(`OTP for ${phone}: ${otp}`);
  console.log("=================================\n");
}