import { NextRequest, NextResponse } from "next/server";

type Locale = "fr" | "en" | "ar";

const SCRIPTED: Record<Locale, string[]> = {
  fr: [
    "",
    "Parfait. Quand souhaitez-vous venir ?",
    "Pour quelle occasion ?",
    "Merveilleux. Je prépare votre récapitulatif et vous redirige vers WhatsApp pour finaliser avec notre concierge.",
  ],
  en: [
    "",
    "Wonderful. When would you like to come in?",
    "What is the occasion?",
    "Lovely. I'll prepare your summary and route you to WhatsApp to finalize with our concierge.",
  ],
  ar: [
    "",
    "ممتاز. متى تودين الحضور؟",
    "بأي مناسبة؟",
    "رائع. سأجهز ملخصك وأوجهك إلى واتساب لإتمام الحجز مع الكونسيرج.",
  ],
};

export async function POST(req: NextRequest) {
  const { step, picks, locale = "fr" } = (await req.json()) as {
    step: number;
    picks: { service?: string; timing?: string; occasion?: string };
    locale: Locale;
  };

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (apiKey) {
    try {
      const Anthropic = (await import("@anthropic-ai/sdk")).default;
      const client = new Anthropic({ apiKey });
      const sys =
        locale === "ar"
          ? "أنت كونسيرج لصالون التجميل الفاخر كوكو بيوتي بار في الدار البيضاء. أجب بإيجاز (جملتين كحد أقصى)، بلطف وأناقة، باللغة العربية فقط."
          : locale === "en"
          ? "You are the concierge for Coco Beauty Bar, a luxury beauty salon in Casablanca across from Clinique Badr. Reply in 1-2 elegant sentences. English only."
          : "Tu es le concierge de Coco Beauty Bar, salon de beauté premium à Casablanca face à la Clinique Badr. Réponds en 1-2 phrases élégantes. Français uniquement.";
      const ctx =
        `Service: ${picks.service ?? "—"} | Timing: ${picks.timing ?? "—"} | Occasion: ${picks.occasion ?? "—"} | Step: ${step}`;
      const next =
        step === 1
          ? locale === "ar" ? "متى تودين الحضور؟" : locale === "en" ? "When would you like to come in?" : "Quand souhaitez-vous venir ?"
          : step === 2
          ? locale === "ar" ? "بأي مناسبة؟" : locale === "en" ? "What is the occasion?" : "Pour quelle occasion ?"
          : locale === "ar" ? "أكدي تفاصيلك ثم تابعي إلى واتساب." : locale === "en" ? "Confirm and continue to WhatsApp." : "Confirmez et continuons sur WhatsApp.";
      const msg = await client.messages.create({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 180,
        system: sys,
        messages: [{ role: "user", content: `Cliente a choisi: ${ctx}. Réponds chaleureusement puis demande: "${next}"` }],
      });
      const text = msg.content.map((c) => (c.type === "text" ? c.text : "")).join("").trim();
      if (text) return NextResponse.json({ reply: text, source: "llm" });
    } catch {
      // fall through to scripted
    }
  }
  return NextResponse.json({ reply: SCRIPTED[locale][step] ?? "", source: "scripted" });
}
