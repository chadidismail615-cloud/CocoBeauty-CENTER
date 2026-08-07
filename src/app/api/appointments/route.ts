import { NextRequest, NextResponse } from "next/server";

// in-memory mock store; replace with a real DB (Vercel KV, Postgres) in production
const BOOKINGS = new Set<string>();

export async function POST(req: NextRequest) {
  const { date, slot } = (await req.json()) as { date: string; slot: string };
  if (!date || !slot) return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  const key = `${date}@${slot}`;
  if (BOOKINGS.has(key)) {
    return NextResponse.json({ error: "Slot already taken" }, { status: 409 });
  }
  BOOKINGS.add(key);
  return NextResponse.json({ ok: true, reference: `COCO-${Date.now().toString(36).toUpperCase()}` });
}

export async function GET() {
  return NextResponse.json({ booked: Array.from(BOOKINGS) });
}
