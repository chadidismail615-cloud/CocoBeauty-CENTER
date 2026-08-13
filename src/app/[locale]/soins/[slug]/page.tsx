import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, BUSINESS, type Locale } from "@/lib/business";
import { TREATMENTS, getTreatmentBySlug } from "@/data/treatments";
import { getDict } from "@/i18n/dictionaries";
import HeaderNavbar from "@/components/HeaderNavbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";

type Params = { locale: string; slug: string };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    TREATMENTS.map((t) => ({ locale, slug: t.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const paramsValue = await params;
  const t = getTreatmentBySlug(paramsValue.slug);
  if (!t) return {};
  const locale: Locale = LOCALES.includes(paramsValue.locale as Locale)
    ? (paramsValue.locale as Locale)
    : "fr";
  const name = t.name[locale];
  const city = locale === "ar" ? "الدار البيضاء" : "Casablanca";
  // Duration is stored in French/English shorthand ("90 min", "3 h") — localize the unit
  // and the "from" preposition so the Arabic title isn't half-French in the SERP.
  const duration =
    locale === "ar" ? t.duration.replace("min", "دقيقة").replace(" h", " ساعات") : t.duration;
  const from = locale === "ar" ? "ابتداءً من" : locale === "en" ? "from" : "dès";

  return {
    title: `${name} ${city} — ${duration}, ${from} ${t.priceMad} MAD`,
    description: t.blurb[locale],
    alternates: {
      canonical: `/${locale}/soins/${t.slug}`,
      languages: {
        fr: `/fr/soins/${t.slug}`,
        en: `/en/soins/${t.slug}`,
        ar: `/ar/soins/${t.slug}`,
        "x-default": `/fr/soins/${t.slug}`,
      },
    },
    openGraph: {
      title: `${name} — ${BUSINESS.name} ${city}`,
      description: t.blurb[locale],
      type: "article",
      locale,
      siteName: BUSINESS.name,
    },
  };
}

export default async function TreatmentPage({ params }: { params: Promise<Params> }) {
  const paramsValue = await params;
  if (!LOCALES.includes(paramsValue.locale as Locale)) notFound();
  const treatment = getTreatmentBySlug(paramsValue.slug);
  if (!treatment) notFound();

  const locale = paramsValue.locale as Locale;
  const d = getDict(locale);
  const name = treatment.name[locale];
  const related = TREATMENTS.filter(
    (t) => t.pillar === treatment.pillar && t.slug !== treatment.slug
  ).slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: treatment.blurb[locale],
    serviceType: name,
    url: `https://cocobeautybar.ma/${locale}/soins/${treatment.slug}`,
    provider: { "@id": "https://cocobeautybar.ma#salon" },
    areaServed: { "@type": "City", name: "Casablanca" },
    offers: {
      "@type": "Offer",
      price: treatment.priceMad,
      priceCurrency: "MAD",
      availability: "https://schema.org/InStock",
    },
    inLanguage: locale,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <HeaderNavbar locale={locale} />
      <main id="main-content" className="pt-32 md:pt-44 pb-24">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10">
          <Breadcrumbs
            locale={locale}
            crumbs={[
              { label: d.soins.breadcrumbHome, href: `/${locale}` },
              { label: d.soins.breadcrumbHub, href: `/${locale}/soins` },
              { label: name },
            ]}
          />

          <article className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-10 bg-bronze" />
                <span className="meta text-bronze-text">
                  {d.soins.detailEyebrow}
                </span>
              </div>
              <h1
                className="font-serif text-espresso italic leading-[0.95] tracking-editorial text-balance"
                style={{ fontSize: "clamp(2.6rem, 6vw, 4.8rem)" }}
              >
                {name}
              </h1>
              <p className="mt-8 text-espresso-soft text-lg leading-relaxed max-w-[62ch]">
                {treatment.detail[locale]}
              </p>

              <section className="mt-14">
                <h2 className="meta text-bronze-text mb-6">
                  {locale === "ar"
                    ? "مراحل الجلسة"
                    : locale === "en"
                    ? "How the session runs"
                    : "Le déroulé de la séance"}
                </h2>
                <ol className="space-y-0 border-t border-bronze/20">
                  {treatment.steps[locale].map((step, i) => (
                    <li
                      key={i}
                      className="flex gap-6 py-5 border-b border-bronze/20 items-baseline"
                    >
                      <span className="meta text-bronze-text tabular-nums shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-espresso-soft leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>

            {/* Sticky booking rail */}
            <aside className="lg:col-span-5">
              <div
                className="lg:sticky lg:top-32 rounded-3xl glass p-8 md:p-10 elevate"
                style={{
                  background: `linear-gradient(165deg, ${treatment.hueTo}18 0%, rgba(255,253,248,0.72) 60%)`,
                }}
              >
                <dl className="space-y-6">
                  <div className="flex items-baseline justify-between gap-6">
                    <dt className="meta text-espresso-muted">
                      {d.soins.duration}
                    </dt>
                    <dd className="font-serif italic text-espresso text-xl">
                      {treatment.duration}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 pt-6 border-t border-bronze/20">
                    <dt className="meta text-espresso-muted">
                      {d.soins.from}
                    </dt>
                    <dd className="font-serif text-cherry text-3xl tabular-nums">
                      {treatment.priceMad}{" "}
                      <span className="meta">MAD</span>
                    </dd>
                  </div>
                </dl>

                <a
                  href={`${BUSINESS.socials.whatsapp}?text=${encodeURIComponent(
                    `${d.soins.bookThis} — ${name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 block text-center bg-cherry hover:bg-cherry-hover text-linen meta px-6 py-4.5 rounded-full transition-colors duration-500 shadow-ambient focus-ring"
                >
                  {d.soins.bookThis}
                </a>
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="mt-3 block text-center meta text-espresso-muted hover:text-cherry transition-colors py-2"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
            </aside>
          </article>

          {/* Related — keeps the silo internally linked */}
          {related.length > 0 && (
            <section className="mt-24 md:mt-32 pt-12 border-t border-bronze/20">
              <h2 className="meta text-bronze-text mb-8">
                {d.soins.related}
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/${locale}/soins/${r.slug}`}
                      className="group block h-full rounded-3xl p-7 glass transition-transform duration-500 hover:-translate-y-1 focus-ring"
                    >
                      <h3 className="font-serif italic text-espresso text-xl group-hover:text-cherry transition-colors duration-500">
                        {r.name[locale]}
                      </h3>
                      <p className="mt-3 text-sm text-espresso-muted leading-relaxed">
                        {r.blurb[locale]}
                      </p>
                      <span className="mt-5 block font-serif text-cherry text-lg tabular-nums">
                        {r.priceMad}{" "}
                        <span className="meta">MAD</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="mt-16">
            <Link
              href={`/${locale}/soins`}
              className="meta text-espresso-muted hover:text-cherry transition-colors"
            >
              {locale === "ar" ? "→" : "←"} {d.soins.backToHub}
            </Link>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
