"use client";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL, REVIEWS } from "@/data/reviewsData";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

export default function ReviewsMarquee({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const rows = [REVIEWS, [...REVIEWS].reverse()];
  return (
    <section id="reviews" className="relative py-32 md:py-48 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 mb-14 md:mb-20">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-10 bg-bronze" />
          <span className="meta text-bronze-text">{d.reviews.eyebrow}</span>
        </div>
        <div className="flex items-end justify-between flex-wrap gap-6">
          <h2
            className="font-serif italic text-espresso leading-[0.95] tracking-editorial max-w-3xl"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.2rem)" }}
          >
            {d.reviews.title}
          </h2>
          <div className="text-end">
            <p className="text-espresso-muted text-sm max-w-xs">{d.reviews.sub}</p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm font-medium text-cherry underline underline-offset-4 focus-ring"
            >
              {GOOGLE_RATING.value}/5 · {GOOGLE_RATING.count} avis Google ↗
            </a>
          </div>
        </div>
      </div>

      {rows.map((row, idx) => (
        <div key={idx} className="relative w-full overflow-hidden mb-5">
          <div className={`flex gap-5 w-max ${idx % 2 === 0 ? "animate-marquee" : "animate-marquee-rev"}`}>
            {[...row, ...row].map((r, i) => (
              <article
                key={`${r.id}-${i}`}
                className="w-[360px] md:w-[440px] shrink-0 rounded-3xl glass p-7 elevate"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-full champagne-gradient flex items-center justify-center text-linen font-serif text-sm">
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-sm text-espresso">{r.name}</div>
                    <div className="meta text-espresso-muted">{r.relativeDate}</div>
                  </div>
                  <div className="ml-auto text-bronze-text text-xs tracking-wider" aria-label={`${r.rating} sur 5`}>
                    {"★".repeat(r.rating)}
                  </div>
                </div>
                <p
                  className="font-serif italic text-espresso-soft leading-relaxed text-[17px]"
                >
                  “{r.excerpt}”
                </p>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block meta text-cherry underline underline-offset-4 focus-ring"
                >
                  Voir sur Google ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
