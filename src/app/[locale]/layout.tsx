import "../globals.css";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { LOCALES, BUSINESS } from "@/lib/business";
import type { Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import JsonLd from "@/components/JsonLd";
import SaraChatWidget from "@/components/SaraChatWidget";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const SEO = {
  fr: {
    title: "Coco Beauty Bar Casablanca — Manucure Russe, Lash Lift, Soins Visage",
    description:
      "Salon de beauté premium à Casablanca, face à la Clinique Badr. Manucure russe, pédicure médicale, soin visage éclat, lash lift. Réservation concierge en ligne.",
    kw: [
      "Manucure Russe Casablanca",
      "Salon beauté Bourgogne Maârif",
      "Lash Lift Casablanca Premium",
      "Pédicure médicale Casa",
      "Coco Beauty Bar",
    ],
    skip: "Aller au contenu",
  },
  en: {
    title: "Coco Beauty Bar Casablanca — Russian Manicure, Lash Lift, Facial",
    description:
      "Premium beauty bar in Casablanca, across from Clinique Badr. Russian manicure, medical pedicure, radiance facial, lash lift.",
    kw: [
      "Russian manicure Casablanca",
      "Best beauty salon Maârif Casablanca",
      "Lash lift Casablanca",
      "Coco Beauty Bar",
    ],
    skip: "Skip to content",
  },
  ar: {
    title: "كوكو بيوتي بار الدار البيضاء — مانيكير روسي ورفع رموش وعناية بالوجه",
    description:
      "صالون تجميل فاخر في الدار البيضاء، أمام عيادة بدر. مانيكير روسي، باديكير طبي، علاج الوجه المشرق، رفع الرموش.",
    kw: [
      "مانيكير روسي الدار البيضاء",
      "صالون تجميل المعاريف",
      "رفع الرموش الدار البيضاء",
    ],
    skip: "تخطي إلى المحتوى",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = LOCALES.includes(rawLocale as Locale) ? (rawLocale as Locale) : "fr";
  const s = SEO[locale] ?? SEO.fr;
  return {
    metadataBase: new URL("https://cocobeautybar.ma"),
    title: { default: s.title, template: "%s · Coco Beauty Bar" },
    description: s.description,
    keywords: s.kw as unknown as string[],
    alternates: {
      canonical: `/${locale}`,
      languages: { fr: "/fr", en: "/en", ar: "/ar", "x-default": "/fr" },
    },
    openGraph: {
      title: s.title,
      description: s.description,
      type: "website",
      locale: locale === "fr" ? "fr_MA" : locale === "ar" ? "ar_MA" : "en_US",
      alternateLocale: ["fr_MA", "en_US", "ar_MA"].filter(
        (value) => value !== (locale === "fr" ? "fr_MA" : locale === "ar" ? "ar_MA" : "en_US")
      ),
      siteName: BUSINESS.name,
      // Images are injected automatically from [locale]/opengraph-image.tsx.
    },
    twitter: {
      card: "summary_large_image",
      title: s.title,
      description: s.description,
    },
    robots: { index: true, follow: true },
  };
}

/**
 * This is the ROOT layout — it owns <html>/<body>.
 *
 * It lives under [locale] on purpose: the html `lang` and `dir` attributes have
 * to be correct in the SERVER-rendered markup. When <html> sat in app/layout.tsx
 * it could only be hardcoded `lang="fr"` and patched by a client effect after
 * hydration, so crawlers and screen readers saw French markup on the Arabic
 * pages and never saw dir="rtl" at all.
 *
 * `/` never reaches a page here — middleware.ts redirects it to /{locale}.
 */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!LOCALES.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const dict = getDict(locale);
  const s = SEO[locale] ?? SEO.fr;

  return (
    <html
      lang={locale}
      dir={dict.dir}
      className={`${display.variable} ${body.variable}`}
    >
      <body className="relative bg-linen font-sans text-espresso antialiased overflow-x-hidden">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cherry focus:px-5 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-linen ltr:focus:left-4 rtl:focus:right-4"
        >
          {s.skip}
        </a>
        {/* Ambient linen wash — fixed so it never repaints during scroll. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-linen-wash"
        />
        <JsonLd locale={locale} />
        <div className="relative z-10">{children}</div>
        <SaraChatWidget locale={locale} />
      </body>
    </html>
  );
}
