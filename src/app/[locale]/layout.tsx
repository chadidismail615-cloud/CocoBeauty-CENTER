import type { Metadata } from "next";
import { LOCALES, BUSINESS } from "@/lib/business";
import type { Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import JsonLd from "@/components/JsonLd";
import ConciergeWidget from "@/components/ConciergeWidget";
import LocaleSetter from "@/components/LocaleSetter";

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: { locale: Locale } }): Promise<Metadata> {
  const seo = {
    fr: {
      title: "Coco Beauty Bar Casablanca — Manucure Russe, Lash Lift, Soins Visage",
      description:
        "Salon de beauté premium à Casablanca, face à la Clinique Badr. Manucure russe, pédicure médicale, soin visage éclat, lash lift. Réservation concierge en ligne.",
      kw: ["Manucure Russe Casablanca", "Salon beauté Bourgogne Maârif", "Lash Lift Casablanca Premium", "Pédicure médicale Casa", "Coco Beauty Bar"],
    },
    en: {
      title: "Coco Beauty Bar Casablanca — Russian Manicure, Lash Lift, Facial",
      description:
        "Premium beauty bar in Casablanca, across from Clinique Badr. Russian manicure, medical pedicure, radiance facial, lash lift.",
      kw: ["Russian manicure Casablanca", "Best beauty salon Maârif Casablanca", "Lash lift Casablanca", "Coco Beauty Bar"],
    },
    ar: {
      title: "كوكو بيوتي بار الدار البيضاء — مانيكير روسي ورفع رموش وعناية بالوجه",
      description: "صالون تجميل فاخر في الدار البيضاء، أمام عيادة بدر. مانيكير روسي، باديكير طبي، علاج الوجه المشرق، رفع الرموش.",
      kw: ["مانيكير روسي الدار البيضاء", "صالون تجميل المعاريف", "رفع الرموش الدار البيضاء"],
    },
  } as const;
  const s = seo[params.locale];
  return {
    title: s.title,
    description: s.description,
    keywords: s.kw as unknown as string[],
    alternates: {
      canonical: `/${params.locale}`,
      languages: { fr: "/fr", en: "/en", ar: "/ar", "x-default": "/fr" },
    },
    openGraph: {
      title: s.title,
      description: s.description,
      type: "website",
      locale: params.locale,
      siteName: BUSINESS.name,
    },
    twitter: {
      card: "summary_large_image",
      title: s.title,
      description: s.description,
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: Locale };
}) {
  const dict = getDict(params.locale);
  return (
    <>
      <LocaleSetter locale={params.locale} dir={dict.dir} />
      <JsonLd locale={params.locale} />
      <div className="relative overflow-x-hidden w-full max-w-full">{children}</div>
      <ConciergeWidget locale={params.locale} />
    </>
  );
}
