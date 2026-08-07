"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { TREATMENTS } from "@/data/treatments";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

const MotionLink = motion(Link);

/** Placeholder imagery keyed by treatment id. Swap for self-hosted photos before launch. */
const TREATMENT_PHOTO: Record<string, string> = {
  "manucure-russe": "1604654894610-df63bc536371",
  "nail-art": "1620331311520-246422fd82f9",
  "medical-pedicure": "1632345031435-8727f6897d53",
  "lash-lift": "1583241800698-7c4d52cdde3d",
  "brow-design": "1559599101-f09722fb4948",
  "soin-eclat": "1570172619644-dfd03ed5d881",
  "cocon-vip": "1540555700478-4be289fbecef",
};

export default function TreatmentTimeline({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [active, setActive] = useState(TREATMENTS[0]);

  return (
    <section id="treatments" className="relative py-32 md:py-48 overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${active.hueTo}22 0%, transparent 60%), radial-gradient(circle at 80% 80%, ${active.hueFrom}55 0%, transparent 70%)`,
          }}
        />
      </AnimatePresence>

      <div className="relative max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="flex items-end justify-between gap-10 mb-16 md:mb-24 flex-wrap">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-champagne/70" />
              <span className="text-[11px] tracking-whisper uppercase text-champagne">{d.treatments.eyebrow}</span>
            </div>
            <h2
              className="font-serif text-alabaster italic leading-[0.95] tracking-editorial text-balance"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.6rem)" }}
            >
              {d.treatments.title}
            </h2>
            <p className="mt-6 text-alabaster/60 text-base md:text-lg max-w-md">{d.treatments.lede}</p>
          </div>
          <div className="hidden md:block text-[11px] tracking-whisper uppercase text-alabaster/40">
            {String(TREATMENTS.indexOf(active) + 1).padStart(2, "0")} / {String(TREATMENTS.length).padStart(2, "0")}
          </div>
        </div>

        {/* horizontal scroll timeline */}
        <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-6 -mx-6 px-6 md:-mx-10 md:px-10 snap-x snap-mandatory">
          {TREATMENTS.map((t) => (
            <MotionLink
              key={t.id}
              href={`/${locale}/soins/${t.slug}`}
              onMouseEnter={() => setActive(t)}
              onFocus={() => setActive(t)}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className={`relative shrink-0 snap-center text-start rounded-3xl overflow-hidden group elevate block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/70 ${
                active.id === t.id ? "ring-1 ring-champagne/40" : "ring-1 ring-alabaster/8"
              }`}
              style={{
                width: "clamp(280px, 32vw, 360px)",
                height: "clamp(380px, 48vh, 480px)",
                background: `linear-gradient(165deg, ${t.hueFrom} 0%, ${t.hueTo}33 100%)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-95 group-hover:opacity-100 transition-opacity duration-1000"
                style={{
                  // TODO(pre-launch): replace with real salon photography in /public.
                  // Keys are keyed on treatment id — keep in sync with data/treatments.ts.
                  backgroundImage: `url(https://images.unsplash.com/photo-${
                    TREATMENT_PHOTO[t.id] ?? "1487412947147-5cebf100ffc2"
                  }?auto=format&fit=crop&w=900&q=80)`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  filter: "contrast(1.04) saturate(1.05)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/85 via-[#1a1410]/30 to-transparent" />

              <div className="relative h-full flex flex-col justify-between p-6 md:p-8">
                <div className="flex items-center justify-between text-[10px] tracking-whisper uppercase text-white/85">
                  <span>{t.pillar}</span>
                  <span>{t.duration}</span>
                </div>
                <div>
                  <h3 className="font-serif italic text-white text-2xl md:text-3xl leading-tight">
                    {t.name[locale]}
                  </h3>
                  <p className="mt-3 text-white/75 text-sm leading-relaxed line-clamp-3">{t.blurb[locale]}</p>
                  <div className="mt-5 flex items-baseline justify-between">
                    <span className="text-[10px] tracking-whisper uppercase text-white/60">{d.treatments.from}</span>
                    <span className="font-serif text-[#F1DFBE] text-2xl">
                      {t.priceMad} <span className="text-xs tracking-whisper">MAD</span>
                    </span>
                  </div>
                </div>
              </div>
            </MotionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
