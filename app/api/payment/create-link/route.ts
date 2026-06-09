import { NextResponse } from "next/server";
import { z } from "zod";

import { generatePaymentLink, type ProgramKey } from "@/lib/razorpay/links";

const createLinkSchema = z.object({
  programKey: z.enum(["48_day", "group_monthly", "inperson", "private_bundle"]),
});

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = createLinkSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const paymentLink = await generatePaymentLink(
    parsed.data.programKey as ProgramKey
  );

  if (!paymentLink) {
    return NextResponse.json(
      { error: "Failed to create payment link" },
      { status: 500 }
    );
  }

  return NextResponse.json({ data: paymentLink });
}
