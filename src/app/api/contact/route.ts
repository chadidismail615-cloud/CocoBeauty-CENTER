import { NextRequest, NextResponse } from "next/server";
import { BUSINESS } from "@/lib/business";
import {
  validateContact,
  hasErrors,
  type ContactPayload,
} from "@/lib/contactSchema";
import { rateLimit } from "@/lib/rateLimit";
import {
  acceptsJson,
  bodyIsTooLarge,
  getClientIp,
  hasTrustedOrigin,
} from "@/lib/requestSecurity";

type Locale = "fr" | "en" | "ar";

const NOT_CONFIGURED: Record<Locale, string> = {
  fr: `L'envoi par e-mail n'est pas encore activé. Écrivez-nous sur WhatsApp ou appelez le ${BUSINESS.phoneDisplay} — nous répondons vite.`,
  en: `Email delivery isn't switched on yet. Message us on WhatsApp or call ${BUSINESS.phoneDisplay} — we reply quickly.`,
  ar: `إرسال البريد الإلكتروني غير مفعّل بعد. راسلينا عبر واتساب أو اتصلي على ${BUSINESS.phoneDisplay} — نرد بسرعة.`,
};

export async function POST(req: NextRequest) {
  const requestId = crypto.randomUUID();
  if (!hasTrustedOrigin(req)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  if (!acceptsJson(req)) {
    return NextResponse.json({ error: "unsupported_media_type" }, { status: 415 });
  }
  if (bodyIsTooLarge(req, 8_192)) {
    return NextResponse.json({ error: "payload_too_large" }, { status: 413 });
  }

  const limit = await rateLimit("contact-minute", getClientIp(req), 3, 60);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "rate_limited" },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } }
    );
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
    // Never log the payload: it contains a name, phone number and possibly email.
    console.warn("[contact] mail transport not configured", { requestId });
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
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error("[contact] Resend rejected the message", {
        requestId,
        status: res.status,
      });
      return NextResponse.json({ error: "send_failed" }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] transport error", {
      requestId,
      error: err instanceof Error ? err.name : "unknown",
    });
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }
}
