import Razorpay from "razorpay";

import { env } from "@/lib/env";

let razorpayClient: Razorpay | null = null;

export function getRazorpayClient(): Razorpay {
  if (!razorpayClient) {
    razorpayClient = new Razorpay({
      key_id: env.razorpay.keyId(),
      key_secret: env.razorpay.keySecret(),
    });
  }

  return razorpayClient;
}
