import { NextResponse } from "next/server";
export async function POST() {
  // Add signature verification with STRIPE_WEBHOOK_SECRET before processing any webhook.
  return NextResponse.json({ error: "Stripe webhook nie je nakonfigurovaný." }, { status: 503 });
}
