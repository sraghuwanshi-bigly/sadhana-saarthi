import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const payload = await request.text();

  return NextResponse.json({
    received: true,
    message: "Webhook scaffolded. Payment confirmation logic coming in Day 7.",
    payloadLength: payload.length,
  });
}
