import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, BUSINESS, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import HeaderNavbar from "@/components/HeaderNavbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ServiceList from "@/components/ServiceList";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const HUB_SEO = {
  fr: {
    title: "Nos Soins — Manucure Russe, Lash Lift, Soin Visage · Casablanca",
    description:
      "Sept protocoles détaillés : manucure russe, nail art, pédicure médicale, lash lift, architecture du regard, soin visage éclat et rituel Cocon VIP. Tarifs et durées à Casablanca.",
  },
  en: {
    title: "Our Treatments — Russian Manicure, Lash Lift, Facial · Casablanca",
    description:
      "Seven detailed protocols: Russian manicure, nail art, medical pedicure, lash lift, brow architecture, radiance facial and the Cocon VIP ritual. Prices and durations in Casablanca.",
  },
  ar: {
    title: "علاجاتنا — مانيكير روسي، رفع الرموش، عناية بالوجه · الدار البيضاء",
    description:
      "سبعة بروتوكولات مفصلة: مانيكير روسي، فن الأظافر، باديكير طبي، رفع الرموش، هندسة الحاجبين، علاج الوجه المشرق، وطقوس كوكون VIP.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = LOCALES.includes(rawLocale as Locale) ? (rawLocale as Locale) : "fr";
  const s = HUB_SEO[locale] ?? HUB_SEO.fr;
  return {
    title: s.title,
    description: s.description,
    alternates: {
      canonical: `/${locale}/soins`,
      languages: {
        fr: "/fr/soins",
        en: "/en/soins",
        ar: "/ar/soins",
        "x-default": "/fr/soins",
      },
    },
    openGraph: {
      title: s.title,
      description: s.description,
      type: "website",
      locale,
      siteName: BUSINESS.name,
    },
  };
}

export default async function SoinsHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!LOCALES.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const d = getDict(locale);

  return (
    <>
      <HeaderNavbar locale={locale} />
      <main id="main-content" className="pt-32 md:pt-44 pb-24">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <Breadcrumbs
            locale={locale}
            crumbs={[
              { label: d.soins.breadcrumbHome, href: `/${locale}` },
              { label: d.soins.breadcrumbHub },
            ]}
          />

          <div className="mt-10 md:mt-14 max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <span aria-hidden="true" className="h-px w-10 bg-bronze" />
              <span className="meta text-bronze-text">{d.soins.hubEyebrow}</span>
            </div>
            <h1
              className="font-serif text-espresso leading-[0.95] tracking-editorial text-balance"
              style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}
            >
              {d.soins.hubTitle}
            </h1>
            <p className="mt-7 text-espresso-muted text-base md:text-lg max-w-xl leading-relaxed text-pretty">
              {d.soins.hubLede}
            </p>
          </div>
        </div>

        {/* Shares the ServiceCard system with the homepage. */}
        <ServiceList locale={locale} withHeading={false} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
