"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star, ArrowRight, Sparkles } from "lucide-react";
import { BUSINESS, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import { openSara } from "@/lib/saraBus";

/* TODO(pre-launch): replace with self-hosted salon photography.
   Placeholder chosen for deep-cherry lacquer tones matching the palette. */
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 90, damping: 20 },
  },
};

export default function HeroSection({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const isRtl = d.dir === "rtl";

  return (
    <section className="relative pt-32 md:pt-44 pb-20 md:pb-28">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* ---------- Left: content ---------- */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Trust badge */}
            <motion.div variants={rise}>
              <div className="inline-flex items-center gap-3 rounded-full border border-bronze/45 bg-linen-card/60 px-4 py-2">
                <span
                  className="flex items-center gap-0.5 text-bronze"
                  aria-hidden="true"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} strokeWidth={1.5} fill="currentColor" />
                  ))}
                </span>
                <span className="meta text-espresso-soft">
                  {BUSINESS.rating.value} ({BUSINESS.rating.count}+ avis Google)
                </span>
                <span aria-hidden="true" className="w-px h-3 bg-bronze/40" />
                <span className="meta text-bronze">{d.hero.badgeStudio}</span>
              </div>
            </motion.div>

            {/* Headline — italic reserved for the emotional words */}
            <motion.h1
              variants={rise}
              className="mt-8 font-serif text-espresso leading-[0.92] tracking-editorial text-balance"
              style={{ fontSize: "clamp(3rem, 7vw, 5.75rem)" }}
            >
              <span className="italic">{d.hero.titlePre}</span>{" "}
              <span className="italic">{d.hero.titleHighlight}</span>{" "}
              <span className="block font-light">{d.hero.titlePost}</span>
            </motion.h1>

            <motion.p
              variants={rise}
              className="mt-7 text-espresso-muted text-base md:text-lg leading-relaxed max-w-[54ch] text-pretty"
            >
              {d.hero.sub}
            </motion.p>

            {/* Action group */}
            <motion.div
              variants={rise}
              className="mt-10 flex flex-wrap items-center gap-4 md:gap-7"
            >
              <motion.a
                href={BUSINESS.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="inline-flex items-center gap-2.5 bg-cherry hover:bg-cherry-hover text-linen meta px-8 py-4.5 rounded-full transition-colors duration-500 shadow-ambient focus-ring"
                style={{ paddingTop: "1.125rem", paddingBottom: "1.125rem" }}
              >
                {d.hero.ctaPrimary}
                <ArrowRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className={isRtl ? "rotate-180" : undefined}
                />
              </motion.a>

              <Link
                href={`/${locale}/soins`}
                className="group inline-flex items-center gap-2 meta text-espresso-soft hover:text-cherry transition-colors duration-300 focus-ring"
              >
                <span className="border-b border-espresso/25 group-hover:border-cherry pb-1 transition-colors duration-300">
                  {d.hero.ctaSecondary}
                </span>
              </Link>
            </motion.div>

            {/* Secondary Sara trigger */}
            <motion.p variants={rise} className="mt-8 text-sm text-espresso-muted">
              {d.hero.saraNudge}{" "}
              <button
                type="button"
                onClick={openSara}
                className="inline-flex items-center gap-1.5 text-cherry font-medium border-b border-cherry/35 hover:border-cherry pb-0.5 transition-colors duration-300 focus-ring"
              >
                <Sparkles size={13} strokeWidth={1.5} aria-hidden="true" />
                {d.hero.saraNudgeLink}
              </button>
            </motion.p>
          </div>

          {/* ---------- Right: visual anchor ---------- */}
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.96 },
              show: {
                opacity: 1,
                scale: 1,
                transition: { type: "spring", stiffness: 70, damping: 22 },
              },
            }}
            className="lg:col-span-6 xl:col-start-7"
          >
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-5xl shadow-lift">
                <Image
                  src={HERO_IMAGE}
                  alt={d.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                {/* Warms the image into the linen canvas rather than cutting hard. */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-cherry/25 via-transparent to-transparent"
                />
              </div>

              {/* Offset floating detail card — breaks the rectangle */}
              <div
                className={`hidden md:block absolute -bottom-8 ${
                  isRtl ? "-right-8" : "-left-8"
                } rounded-4xl glass px-7 py-6 max-w-[15rem]`}
              >
                <div className="meta text-bronze">{BUSINESS.address.district}</div>
                <p className="mt-2.5 font-serif italic text-espresso text-xl leading-snug">
                  {BUSINESS.address.landmark}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
