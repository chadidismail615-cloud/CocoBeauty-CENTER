"use client";

import Image from "next/image";
import { useState } from "react";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

const COPY = {
  fr: { before: "Avant", after: "Après", note: "Démonstration visuelle — les photos authentiques du salon remplaceront ces illustrations." },
  en: { before: "Before", after: "After", note: "Visual demonstration — authentic salon photos will replace these illustrations." },
  ar: { before: "قبل", after: "بعد", note: "عرض توضيحي — ستستبدل صور الصالون الحقيقية هذه الصور المؤقتة." },
} as const;

export default function BeforeAfterReveal({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const copy = COPY[locale];
  const [position, setPosition] = useState(50);

  return (
    <section className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="mb-14 max-w-2xl md:mb-20">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-bronze" />
            <span className="meta text-bronze-text">{d.reveal.eyebrow}</span>
          </div>
          <h2
            className="font-serif italic leading-[0.95] tracking-editorial text-espresso"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.2rem)" }}
          >
            {d.reveal.title}
          </h2>
          <p className="mt-5 max-w-md text-base text-espresso-muted md:text-lg">{d.reveal.sub}</p>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-espresso-muted">{copy.note}</p>
        </div>

        <div className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-3xl ring-1 ring-cherry/20 sm:aspect-[16/10] md:aspect-[21/9]">
          <Image
            src="https://images.unsplash.com/photo-1604948501466-4e9c339b9c24?auto=format&fit=crop&w=1600&q=80"
            alt={`${copy.before} — illustration de manucure`}
            fill
            sizes="(max-width: 768px) 100vw, 1320px"
            className="object-cover grayscale-[0.45] brightness-90"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)` }}
          >
            <Image
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1600&q=80"
              alt={`${copy.after} — illustration de manucure`}
              fill
              sizes="(max-width: 768px) 100vw, 1320px"
              className="object-cover"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-bronze"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full glass-light text-velvet">
              <span className="text-xs tracking-whisper">↔</span>
            </div>
          </div>

          <label htmlFor="before-after-slider" className="sr-only">
            {copy.before} — {copy.after}
          </label>
          <input
            id="before-after-slider"
            type="range"
            min="2"
            max="98"
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
          />

          <div className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-black/40 px-3 py-1.5 meta text-white">
            {copy.before}
          </div>
          <div className="pointer-events-none absolute right-4 top-4 z-20 rounded-full bg-black/40 px-3 py-1.5 meta text-[#F1DFBE]">
            {copy.after}
          </div>
        </div>
      </div>
    </section>
  );
}
