import { ImageResponse } from "next/og";
import { LOCALES, BUSINESS, type Locale } from "@/lib/business";

/**
 * Social share card, generated at build time — one per locale.
 *
 * Replaces the `/og.jpg` URL that JsonLd and the metadata referenced but which
 * never existed, so every share previewed as a broken card.
 *
 * satori (which powers ImageResponse) supports a flexbox subset only: no grid,
 * no float, and every element needs an explicit `display`.
 */
/* The node build of @vercel/og crashes at prerender on Windows (it calls
   fileURLToPath on a Windows path). The edge build is wasm-based and portable,
   so the image generates identically on Windows and on Vercel's Linux builders. */
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${BUSINESS.name} — ${BUSINESS.address.district}, ${BUSINESS.address.city}`;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const LINEN = "#FAF7F2";
const ESPRESSO = "#3D302A";
const CHERRY = "#4A0E17";
const BRONZE = "#8A7043";
const BLUSH = "#B08585";

const COPY = {
  fr: { line1: "Rituels. Précision.", line2: "L'Artisanat.", strap: "Manucure russe · Lash lift · Soin visage" },
  en: { line1: "Ritual. Precision.", line2: "Craft.", strap: "Russian manicure · Lash lift · Facial" },
  // Satori's bundled font cannot shape Arabic reliably. The Arabic page uses a
  // Latin brand-safe fallback so social crawlers always receive a valid image.
  ar: { line1: "Beauty rituals.", line2: "Casablanca.", strap: "Russian manicure · Lash lift · Facial" },
} as const;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = LOCALES.includes(rawLocale as Locale) ? (rawLocale as Locale) : "fr";
  const c = COPY[locale] ?? COPY.fr;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 88px",
          background: `linear-gradient(135deg, ${LINEN} 0%, #F3EDE2 100%)`,
          position: "relative",
        }}
      >
        {/* cherry edge */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 12,
            background: CHERRY,
            display: "flex",
          }}
        />
        {/* warm bloom */}
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -160,
            width: 620,
            height: 620,
            borderRadius: 999,
            background: BLUSH,
            opacity: 0.18,
            display: "flex",
          }}
        />

        {/* wordmark */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 700, color: ESPRESSO, letterSpacing: -1 }}>
            Coco
          </div>
          <div
            style={{
              fontSize: 20,
              color: BRONZE,
              letterSpacing: 7,
              paddingBottom: 12,
              display: "flex",
            }}
          >
            BEAUTY BAR
          </div>
        </div>

        <div style={{ width: 86, height: 2, background: BRONZE, margin: "26px 0 34px", display: "flex" }} />

        <div style={{ fontSize: 74, color: ESPRESSO, lineHeight: 1.1, display: "flex" }}>
          {c.line1}
        </div>
        <div style={{ fontSize: 74, color: BLUSH, lineHeight: 1.1, display: "flex" }}>
          {c.line2}
        </div>

        <div style={{ fontSize: 26, color: "#6E615A", marginTop: 30, display: "flex" }}>
          {c.strap}
        </div>

        <div
          style={{
            marginTop: 30,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 19,
            letterSpacing: 2.4,
            color: BRONZE,
          }}
        >
          <span>{BUSINESS.address.district.toUpperCase()}</span>
          <span>·</span>
          <span>{BUSINESS.address.city.toUpperCase()}</span>
        </div>
      </div>
    ),
    size
  );
}
