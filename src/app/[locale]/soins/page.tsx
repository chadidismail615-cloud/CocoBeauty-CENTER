import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, BUSINESS, type Locale } from "@/lib/business";
import { TREATMENTS } from "@/data/treatments";
import { getDict } from "@/i18n/dictionaries";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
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
  params: { locale: Locale };
}): Promise<Metadata> {
  const s = HUB_SEO[params.locale] ?? HUB_SEO.fr;
  return {
    title: s.title,
    description: s.description,
    alternates: {
      canonical: `/${params.locale}/soins`,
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
      locale: params.locale,
      siteName: BUSINESS.name,
    },
  };
}

export default function SoinsHub({ params }: { params: { locale: Locale } }) {
  if (!LOCALES.includes(params.locale)) notFound();
  const { locale } = params;
  const d = getDict(locale);

  return (
    <>
      <Navigation locale={locale} />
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
              <span className="h-px w-10 bg-champagne/70" />
              <span className="text-[11px] tracking-whisper uppercase text-champagne">
                {d.soins.hubEyebrow}
              </span>
            </div>
            <h1
              className="font-serif text-alabaster italic leading-[0.95] tracking-editorial text-balance"
              style={{ fontSize: "clamp(2.6rem, 6vw, 5rem)" }}
            >
              {d.soins.hubTitle}
            </h1>
            <p className="mt-7 text-alabaster/60 text-base md:text-lg max-w-xl leading-relaxed">
              {d.soins.hubLede}
            </p>
          </div>

          {/* Asymmetric editorial list — deliberately not a 3-up card grid. */}
          <ul className="mt-16 md:mt-24 border-t border-alabaster/8">
            {TREATMENTS.map((t, i) => (
              <li key={t.id} className="border-b border-alabaster/8">
                <Link
                  href={`/${locale}/soins/${t.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline py-8 md:py-11 transition-colors duration-500 hover:bg-velvet/40 -mx-4 px-4 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60"
                >
                  <span className="md:col-span-1 text-[11px] tracking-whisper uppercase text-alabaster/35 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="md:col-span-5">
                    <h2 className="font-serif italic text-alabaster text-2xl md:text-3xl leading-tight group-hover:text-champagne transition-colors duration-500">
                      {t.name[locale]}
                    </h2>
                  </div>
                  <p className="md:col-span-4 text-sm text-alabaster/60 leading-relaxed">
                    {t.blurb[locale]}
                  </p>
                  <div className="md:col-span-2 flex md:flex-col md:items-end gap-3 md:gap-1">
                    <span className="text-[10px] tracking-whisper uppercase text-alabaster/40">
                      {t.duration}
                    </span>
                    <span className="font-serif text-champagne text-xl tabular-nums">
                      {t.priceMad}{" "}
                      <span className="text-[10px] tracking-whisper">MAD</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
