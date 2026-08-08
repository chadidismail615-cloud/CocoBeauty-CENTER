import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/business";
import {
  validateContact,
  hasErrors,
  type ContactPayload,
} from "@/lib/contactSchema";

type Locale = "fr" | "en" | "ar";

/* Simple in-memory rate limit. Good enough to stop casual abuse; it resets on
   redeploy and is per-instance, so if this site ever gets real spam pressure
   move it to Vercel KV / Upstash. */
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // crude bound on memory
  return recent.length > MAX_PER_WINDOW;
}

const NOT_CONFIGURED: Record<Locale, string> = {
  fr: `L'envoi par e-mail n'est pas encore activé. Écrivez-nous sur WhatsApp ou appelez le ${BUSINESS.phoneDisplay} — nous répondons vite.`,
  en: `Email delivery isn't switched on yet. Message us on WhatsApp or call ${BUSINESS.phoneDisplay} — we reply quickly.`,
  ar: `إرسال البريد الإلكتروني غير مفعّل بعد. راسلينا عبر واتساب أو اتصلي على ${BUSINESS.phoneDisplay} — نرد بسرعة.`,
};

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: Partial<ContactPayload> & { locale?: Locale };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const locale: Locale = (["fr", "en", "ar"] as const).includes(body.locale as Locale)
    ? (body.locale as Locale)
    : "fr";

  // Honeypot: bots fill every field. Return 200 so they don't learn anything.
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  // Server-side validation is the real gate; the client copy is only a courtesy.
  const errors = validateContact(body, locale);
  if (hasErrors(errors)) {
    return NextResponse.json({ error: "validation", errors }, { status: 400 });
  }

  const payload = {
    name: String(body.name).trim(),
    phone: String(body.phone).trim(),
    email: String(body.email ?? "").trim(),
    treatment: String(body.treatment ?? "").trim(),
    message: String(body.message).trim(),
    locale,
    receivedAt: new Date().toISOString(),
  };

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? BUSINESS.email;
  const from = process.env.CONTACT_FROM_EMAIL;

  /* No mail transport configured. We deliberately do NOT return a success state:
     telling a client "message sent" when nothing was sent means real enquiries
     vanish silently. Fail loudly and hand them a channel that works. */
  if (!apiKey || !from) {
    console.warn(
      "[contact] RESEND_API_KEY/CONTACT_FROM_EMAIL not set — enquiry not delivered:",
      JSON.stringify(payload)
    );
    return NextResponse.json(
      { error: "not_configured", message: NOT_CONFIGURED[locale] },
      { status: 503 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: payload.email || undefined,
        subject: `Nouvelle demande — ${payload.name}${
          payload.treatment ? ` · ${payload.treatment}` : ""
        }`,
        text: [
          `Nom      : ${payload.name}`,
          `Téléphone: ${payload.phone}`,
          `E-mail   : ${payload.email || "—"}`,
          `Soin     : ${payload.treatment || "—"}`,
          `Langue   : ${payload.locale}`,
          `Reçu le  : ${payload.receivedAt}`,
          "",
          payload.message,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("[contact] Resend rejected the message:", res.status, detail);
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] transport error:", err);
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
