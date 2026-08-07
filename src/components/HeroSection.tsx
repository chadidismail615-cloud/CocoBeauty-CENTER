"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Star, ArrowRight, Sparkles } from "lucide-react";
import { BUSINESS, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import { openSara } from "@/lib/saraBus";

/* ---------------------------------------------------------------------------
   Media
   ---------------------------------------------------------------------------
   BACKGROUND_VIDEO is not in the repo yet — `public/` does not exist. Until the
   asset is added the <video> silently fails and BACKGROUND_POSTER carries the
   section, so the hero never renders as an empty box. Drop a ~6-10s, muted,
   H.264 loop at the path below (keep it under ~2 MB; it is decorative).
--------------------------------------------------------------------------- */
const BACKGROUND_VIDEO = "/videos/silk-loop.mp4";

/* TODO(pre-launch): replace both with self-hosted salon photography. */
const BACKGROUND_POSTER =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=80";
const PORTRAIT_IMAGE =
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80";

/* ---------------------------------------------------------------------------
   Rose accent for the emphasised headline word.

   ⚠️ ACCESSIBILITY: the specified #CFA9A9 measures 1.98:1 against the #FAF7F2
   canvas. WCAG AA requires 3:1 for large text, so this fails — the word is
   legible to most sighted users but will wash out in bright light, on cheap
   panels, and for anyone with low vision.

   Swap the constant below to ROSE_ACCESSIBLE (#A97070 → 3.75:1) to be compliant
   while keeping the same feminine rose character.
--------------------------------------------------------------------------- */
const ROSE = {
  /** As specified. Decorative-grade only — 1.98:1 against the linen canvas. */
  blush: "#CFA9A9",
  /** Same rose character, WCAG AA compliant for large text — 3.75:1. */
  accessible: "#A97070",
} as const;

const ROSE_ACCENT: string = ROSE.blush;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 90, damping: 20 },
  },
};

export default function HeroSection({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const isRtl = d.dir === "rtl";
  const reduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  /* The media `error` event does not bubble and commonly fires before React
     hydrates, so the JSX onError handler alone misses it and the dead <video>
     stays mounted. Re-check the element's own state on mount, and attach a
     native listener for failures that arrive later. */
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const fail = () => setVideoFailed(true);
    // NETWORK_NO_SOURCE means the browser already gave up on every source.
    if (el.error || el.networkState === el.NETWORK_NO_SOURCE) {
      fail();
      return;
    }
    el.addEventListener("error", fail);
    return () => el.removeEventListener("error", fail);
  }, []);

  /* Parallax: track this section moving through the viewport, not the whole page,
     so the float is tied to the hero's own travel. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const portraitY = useSpring(rawY, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-32 md:pt-44 pb-20 md:pb-28"
    >
      {/* ---------- Ambient media background ---------- */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {!videoFailed && !reduceMotion && (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={BACKGROUND_VIDEO}
            poster={BACKGROUND_POSTER}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            onError={() => setVideoFailed(true)}
          />
        )}
        {(videoFailed || reduceMotion) && (
          <Image
            src={BACKGROUND_POSTER}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        {/* Readability mask — opaque behind the copy, clearing toward the media.
            Mirrored for RTL so the solid end always sits under the text column. */}
        <div
          className={`absolute inset-0 ${
            isRtl
              ? "bg-gradient-to-l from-[#FAF7F2]/90 via-[#FAF7F2]/70 to-transparent"
              : "bg-gradient-to-r from-[#FAF7F2]/90 via-[#FAF7F2]/70 to-transparent"
          }`}
        />
        {/* Settles the media into the page below instead of cutting hard. */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-linen to-transparent" />
      </div>

      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* ---------- Left: content ---------- */}
          <div className="lg:col-span-6">
            {/* Trust badge */}
            <motion.div variants={rise}>
              <div className="inline-flex items-center gap-3 rounded-full border border-bronze/45 bg-linen-card/70 px-4 py-2 backdrop-blur-sm">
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

            {/* Headline */}
            <motion.h1
              variants={rise}
              className="mt-8 font-serif text-espresso leading-[0.92] tracking-editorial text-balance"
              style={{ fontSize: "clamp(3rem, 7vw, 5.75rem)" }}
            >
              <span className="italic">{d.hero.titlePre}</span>{" "}
              <span className="italic">{d.hero.titleHighlight}</span>{" "}
              <span
                className="block font-light italic"
                style={{ color: ROSE_ACCENT }}
              >
                {d.hero.titlePost}
              </span>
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
                initial={{ boxShadow: "0 0 0 0 rgba(197, 160, 89, 0)" }}
                whileHover={
                  reduceMotion
                    ? { scale: 1.02 }
                    : {
                        scale: 1.03,
                        boxShadow: [
                          "0 0 0 0 rgba(197, 160, 89, 0.5)",
                          "0 0 28px 6px rgba(197, 160, 89, 0.5)",
                          "0 0 0 0 rgba(197, 160, 89, 0.5)",
                        ],
                      }
                }
                whileTap={{ scale: 0.97 }}
                transition={{
                  scale: { type: "spring", stiffness: 320, damping: 20 },
                  boxShadow: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-cherry px-8 py-[1.125rem] text-linen meta transition-colors duration-500 hover:bg-cherry-hover focus-ring"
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
                className="group inline-flex items-center gap-2 meta text-espresso-soft transition-colors duration-300 hover:text-cherry focus-ring"
              >
                <span className="border-b border-espresso/25 pb-1 transition-colors duration-300 group-hover:border-cherry">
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
                className="inline-flex items-center gap-1.5 border-b border-cherry/35 pb-0.5 font-medium text-cherry transition-colors duration-300 hover:border-cherry focus-ring"
              >
                <Sparkles size={13} strokeWidth={1.5} aria-hidden="true" />
                {d.hero.saraNudgeLink}
              </button>
            </motion.p>
          </div>

          {/* ---------- Right: parallax portrait ---------- */}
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
            {/* Parallax lives on an inner element so it never fights the
                entrance transform on the parent. */}
            <motion.div style={{ y: reduceMotion ? 0 : portraitY }} className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-5xl shadow-lift">
                <Image
                  src={PORTRAIT_IMAGE}
                  alt={d.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-cherry/25 via-transparent to-transparent"
                />
              </div>

              {/* Offset floating detail card — breaks the rectangle */}
              <div
                className={`absolute -bottom-8 hidden rounded-4xl glass px-7 py-6 md:block max-w-[15rem] ${
                  isRtl ? "-right-8" : "-left-8"
                }`}
              >
                <div className="meta text-bronze">{BUSINESS.address.district}</div>
                <p className="mt-2.5 font-serif text-xl italic leading-snug text-espresso">
                  {BUSINESS.address.landmark}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
