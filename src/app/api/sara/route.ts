import { NextRequest, NextResponse } from "next/server";
import { TREATMENTS } from "@/data/treatments";
import { BUSINESS } from "@/lib/business";

type Locale = "fr" | "en" | "ar";
type ChatMessage = { role: "user" | "assistant"; content: string };

const MAX_MESSAGES = 12;
const MAX_CHARS = 800;

/** Fallback used when no API key is configured, or the model call fails. */
const FALLBACK: Record<Locale, string> = {
  fr: "Je ne peux pas répondre dans l'immédiat. Notre concierge vous répondra plus vite sur WhatsApp — ou appelez-nous au " + BUSINESS.phoneDisplay + ".",
  en: "I can't answer right now. Our concierge will get back to you faster on WhatsApp — or call us at " + BUSINESS.phoneDisplay + ".",
  ar: "لا أستطيع الرد حاليًا. سيرد عليك الكونسيرج بسرعة أكبر عبر واتساب — أو اتصلي بنا على " + BUSINESS.phoneDisplay + ".",
};

function systemPrompt(locale: Locale) {
  const menu = TREATMENTS.map(
    (t) => `- ${t.name[locale]} (${t.duration}, ${t.priceMad} MAD): ${t.blurb[locale]}`
  ).join("\n");

  const lang =
    locale === "ar"
      ? "Reply in Arabic only."
      : locale === "en"
      ? "Reply in English only."
      : "Réponds en français uniquement.";

  return `You are Sara, the beauty advisor for ${BUSINESS.name}, a premium salon in Casablanca (${BUSINESS.address.full}, ${BUSINESS.address.landmark}).

Your job is to understand what the client needs and point them to the right treatment from this menu:
${menu}

Hours: ${BUSINESS.hoursLabel[locale]}
Phone: ${BUSINESS.phoneDisplay}

Rules:
- ${lang}
- Keep replies to 2-3 short sentences. Warm, precise, never gushing.
- Recommend a specific treatment by name when you can, with its duration and price.
- Never invent treatments, prices, promotions, or availability that are not listed above.
- You cannot make, change or confirm bookings. To book, direct the client to WhatsApp or the phone number.
- For medical concerns (diabetes, infections, skin conditions, pregnancy), tell them to mention it when booking so the protocol can be adapted. Do not give medical advice.
- If you don't know, say so and offer the phone number.`;
}

export async function POST(req: NextRequest) {
  let body: { messages?: ChatMessage[]; locale?: Locale };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const locale: Locale = (["fr", "en", "ar"] as const).includes(body.locale as Locale)
    ? (body.locale as Locale)
    : "fr";

  const messages = (body.messages ?? [])
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (messages.length === 0) {
    return NextResponse.json({ error: "no_messages" }, { status: 400 });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ reply: FALLBACK[locale], source: "fallback" });
  }

  try {
    const Anthropic = (await import("@anthropic-ai/sdk")).default;
    const client = new Anthropic({ apiKey });
    const msg = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 300,
      system: systemPrompt(locale),
      messages,
    });
    const reply = msg.content
      .map((c) => (c.type === "text" ? c.text : ""))
      .join("")
      .trim();

    return NextResponse.json({
      reply: reply || FALLBACK[locale],
      source: reply ? "llm" : "fallback",
    });
  } catch (err) {
    console.error("[sara] model call failed:", err);
    return NextResponse.json({ reply: FALLBACK[locale], source: "fallback" });
  }
}
