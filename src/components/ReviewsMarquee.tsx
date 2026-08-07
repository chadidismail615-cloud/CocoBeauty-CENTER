"use client";
import { REVIEWS } from "@/data/reviewsData";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

export default function ReviewsMarquee({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const rows = [REVIEWS, [...REVIEWS].reverse()];
  return (
    <section id="reviews" className="relative py-32 md:py-48 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 mb-14 md:mb-20">
        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-10 bg-champagne/70" />
          <span className="text-[11px] tracking-whisper uppercase text-champagne">{d.reviews.eyebrow}</span>
        </div>
        <div className="flex items-end justify-between flex-wrap gap-6">
          <h2
            className="font-serif italic text-alabaster leading-[0.95] tracking-editorial max-w-3xl"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.2rem)" }}
          >
            {d.reviews.title}
          </h2>
          <p className="text-alabaster/55 text-sm max-w-xs">{d.reviews.sub}</p>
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
                  <div className="w-11 h-11 rounded-full champagne-gradient flex items-center justify-center text-velvet font-serif text-sm">
                    {r.initials}
                  </div>
                  <div>
                    <div className="text-sm text-alabaster">{r.name}</div>
                    <div className="text-[10px] tracking-whisper uppercase text-alabaster/40">
                      {r.service} · Google
                    </div>
                  </div>
                  <div className="ml-auto text-champagne text-xs tracking-wider">★★★★★</div>
                </div>
                <p
                  className="font-serif italic text-alabaster/85 leading-relaxed text-[17px]"
                  dir={r.locale === "ar" ? "rtl" : "ltr"}
                >
                  “{r.quote}”
                </p>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
