import { NextResponse } from "next/server";
export async function POST() {
  // Payments intentionally disabled until the operator, tax model and Stripe account are confirmed.
  return NextResponse.json({ error: "Platby KREO zatiaľ nie sú aktivované." }, { status: 503 });
}
