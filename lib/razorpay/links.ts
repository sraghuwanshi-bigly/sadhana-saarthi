import { env } from "@/lib/env";
import { getRazorpayClient } from "@/lib/razorpay/client";
import { detectPricingIntent, PROGRAMS, type ProgramKey } from "@/lib/razorpay/intent";

export { detectPricingIntent, type ProgramKey };

export type PaymentLinkData = {
  url: string;
  amount: number;
  programName: string;
};

export async function generatePaymentLink(
  programKey: ProgramKey
): Promise<PaymentLinkData | null> {
  const program = PROGRAMS[programKey];
  const razorpay = getRazorpayClient();

  try {
    const link = await razorpay.paymentLink.create({
      amount: program.amount,
      currency: "INR",
      accept_partial: false,
      description: program.programName,
      customer: {
        name: "Sadhana Saarthi Guest",
        email: "guest@sadhanasaarthi.in",
        contact: "9999999999",
      },
      notify: { sms: true, email: true },
      reminder_enable: true,
      callback_url: `${env.app.url()}/payment/success`,
      callback_method: "get",
    });

    return {
      url: link.short_url,
      amount: program.amount / 100,
      programName: program.programName,
    };
  } catch (error) {
    console.error("Razorpay error:", error);
    return null;
  }
}
