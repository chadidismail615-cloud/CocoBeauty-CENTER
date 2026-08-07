"use client";

import { motion } from "framer-motion";
import { TREATMENTS } from "@/data/treatments";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";
import ServiceCard from "./ServiceCard";

export default function ServiceList({
  locale,
  withHeading = true,
}: {
  locale: Locale;
  withHeading?: boolean;
}) {
  const d = getDict(locale);
  const isRtl = d.dir === "rtl";

  return (
    <section id="treatments" className="relative py-24 md:py-36">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        {withHeading && (
          <div className="max-w-2xl mb-14 md:mb-20">
            <div className="flex items-center gap-3 mb-5">
              <span aria-hidden="true" className="h-px w-10 bg-bronze" />
              <span className="meta text-bronze-text">{d.treatments.eyebrow}</span>
            </div>
            <h2
              className="font-serif text-espresso leading-[0.95] tracking-editorial text-balance"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4.25rem)" }}
            >
              {d.treatments.title}
            </h2>
            <p className="mt-6 text-espresso-muted text-base md:text-lg leading-relaxed">
              {d.treatments.lede}
            </p>
          </div>
        )}

        <motion.ul
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-3 md:gap-4"
        >
          {TREATMENTS.map((t, i) => (
            <ServiceCard
              key={t.id}
              treatment={t}
              index={i}
              locale={locale}
              ctaLabel={d.treatments.bookCta}
              isRtl={isRtl}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
