"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";
import { BUSINESS, LOCALES, type Locale } from "@/lib/business";
import { TREATMENTS } from "@/data/treatments";
import { getDict } from "@/i18n/dictionaries";
import { openSara } from "@/lib/saraBus";
import { useOpenStatus } from "@/lib/useOpenStatus";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

/** The signature package drives the offer tag — no hardcoded price. */
const SIGNATURE = TREATMENTS.find((t) => t.pillar === "package") ?? TREATMENTS[0];
/** Four shortcuts into the silo; the rest live on /soins. */
const RAIL_SERVICES = TREATMENTS.filter((t) => t.pillar !== "package").slice(0, 4);

export default function HeroSection({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const isRtl = d.dir === "rtl";
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  /* Scroll + pointer parallax. Motion values are written outside React's render
     cycle, so pointer movement never triggers a re-render. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const scrollDrift = useSpring(useTransform(scrollYProgress, [0, 1], [0, 70]), {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const soft = { stiffness: 60, damping: 22, mass: 0.6 };
  // Floating tags keep a restrained pointer drift for a subtle sense of depth.
  const tagsX = useSpring(useTransform(pointerX, [-1, 1], [-16, 16]), soft);
  const tagsY = useSpring(useTransform(pointerY, [-1, 1], [-12, 12]), soft);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    pointerX.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    pointerY.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      className="relative isolate overflow-hidden"
    >
      {/* Decorative background: the poster is always present, while the video
          is skipped for visitors who prefer reduced motion. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30 bg-cover bg-center"
        style={{ backgroundImage: "url('/videos/nail-hero-poster.jpg')" }}
      />
      <video
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/nail-hero-poster.jpg"
        className="hero-video-media pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden"
      >
        <source src="/videos/nail-hero.webm" type="video/webm" />
        <source src="/videos/nail-hero.mp4" type="video/mp4" />
      </video>
      <div aria-hidden="true" className="hero-video-overlay pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 bg-gradient-to-b from-transparent via-linen/65 to-linen"
      />

      {/* ---------- Drift word ---------- */}
      <motion.span
        aria-hidden="true"
        style={{ y: reduceMotion ? 0 : scrollDrift }}
        className="pointer-events-none absolute top-1/2 -z-10 select-none whitespace-nowrap font-serif font-light italic leading-none -translate-y-1/2 ltr:-left-[3%] rtl:-right-[3%]"
      >
        <span
          className="block"
          style={{
            fontSize: "clamp(88px, 17vw, 190px)",
            color: "transparent",
            WebkitTextStroke: "0.6px rgba(138, 112, 67, 0.16)",
          }}
        >
          {d.hero.driftWord}
        </span>
      </motion.span>

      <div className="relative mx-auto grid min-h-[85svh] max-w-[1440px] grid-cols-1 pt-28 md:pt-32">
        {/* ================= LEFT RAIL ================= */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="hidden"
          aria-hidden="true"
        >
          <motion.div variants={rise}>
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="block h-px w-7 bg-bronze-text" />
              <span className="meta text-bronze-text">{d.hero.railEyebrow}</span>
            </div>
            <p className="max-w-[260px] text-sm leading-relaxed text-espresso-muted">
              {d.hero.railTagline}
            </p>
          </motion.div>

          <motion.div
            variants={rise}
            className="border-y border-bronze/20 py-5 lg:max-w-[260px]"
          >
            <div className="meta mb-3 text-espresso-muted/80">{d.hero.railServices}</div>
            <ul className="flex flex-col">
              {RAIL_SERVICES.map((t) => (
                <li key={t.id} className="border-b border-bronze/15 last:border-b-0">
                  <Link
                    href={`/${locale}/soins/${t.slug}`}
                    className="group flex items-center justify-between gap-3 py-3 text-espresso-soft transition-colors duration-300 hover:text-cherry focus-ring"
                  >
                    <span className="text-[13px]">{t.name[locale]}</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-300 ${
                        isRtl
                          ? "rotate-180 group-hover:-translate-x-1"
                          : "group-hover:translate-x-1"
                      }`}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="relative min-h-[calc(85svh-7rem)] md:min-h-[calc(85svh-8rem)]">
          {/* Floating tags */}
          <motion.div
            style={{ x: reduceMotion ? 0 : tagsX, y: reduceMotion ? 0 : tagsY }}
            className="pointer-events-none absolute inset-0 z-10 hidden md:block"
          >
            <FloatTag
              delay={0.4}
              reduce={!!reduceMotion}
              className="top-6 ltr:right-8 rtl:left-8"
              label={d.hero.tagSignature}
              value={SIGNATURE.name[locale]}
              sub={`${SIGNATURE.duration} · ${SIGNATURE.priceMad} MAD`}
            />
            <LiveStatusTag
              delay={0.55}
              reduce={!!reduceMotion}
              openLabel={d.hero.tagOpen}
              closedLabel={d.hero.tagClosed}
            />
            <FloatTag
              delay={0.7}
              reduce={!!reduceMotion}
              className="top-[17rem] ltr:right-16 rtl:left-16"
              label={d.hero.tagRating}
              value={`★ ${BUSINESS.rating.value}`}
            />
          </motion.div>

          {/* Headline + CTA, bottom-aligned */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative z-20 flex min-h-[calc(85svh-7rem)] w-full max-w-[700px] flex-col justify-center px-6 py-10 sm:px-10 md:min-h-[calc(85svh-8rem)] md:justify-end md:px-14 md:py-16 lg:px-20"
          >
            <motion.div variants={rise}>
              <div className="mb-5 flex items-center gap-3">
                <span aria-hidden="true" className="block h-px w-7 bg-bronze-text" />
                <span className="meta text-bronze-text">{d.hero.kicker}</span>
              </div>

              <h1
                className="max-w-[11ch] font-serif leading-[0.95] tracking-editorial text-espresso text-balance"
                style={{ fontSize: "clamp(2.6rem, 5.7vw, 5.15rem)" }}
              >
                <span className="italic">{d.hero.titlePre}</span>{" "}
                <span className="italic">{d.hero.titleHighlight}</span>{" "}
                <span className="block font-light italic text-blush">
                  {d.hero.titlePost}
                </span>
              </h1>

              <p className="mt-6 max-w-[46ch] text-sm leading-relaxed text-espresso-muted md:text-base text-pretty">
                {d.hero.sub}
              </p>
            </motion.div>

            <motion.div variants={rise} className="mt-8 flex max-w-[460px] flex-col gap-2.5 md:mt-9">
              {/* Primary CTA — breathing gold glow */}
              <motion.a
                href={BUSINESS.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ boxShadow: "0 0 0 0 rgba(197,160,89,0)" }}
                whileHover={
                  reduceMotion
                    ? { scale: 1.02 }
                    : {
                        scale: 1.03,
                        boxShadow: [
                          "0 0 0 0 rgba(197,160,89,0.5)",
                          "0 0 30px 7px rgba(197,160,89,0.5)",
                          "0 0 0 0 rgba(197,160,89,0.5)",
                        ],
                      }
                }
                whileTap={{ scale: 0.98 }}
                transition={{
                  scale: { type: "spring", stiffness: 320, damping: 20 },
                  boxShadow: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="flex items-center justify-between gap-4 rounded-full bg-cherry px-7 py-4 text-linen transition-colors duration-500 hover:bg-cherry-hover focus-ring"
              >
                <span>
                  <span className="block meta">{d.hero.ctaPrimary}</span>
                  <span className="mt-1 block text-[11px] text-linen/60">
                    {d.hero.ctaPrimarySub}
                  </span>
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="flex shrink-0 items-center justify-center"
                >
                  <ArrowRight
                    size={18}
                    strokeWidth={1.5}
                    className={isRtl ? "rotate-180" : undefined}
                  />
                </motion.span>
              </motion.a>

              {/* Ghost duo */}
              <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
                <Link
                  href={`/${locale}/soins`}
                  className="flex items-center gap-2.5 rounded-2xl border border-bronze/30 bg-linen-card/50 px-4 py-3.5 transition-colors duration-300 hover:border-bronze/60 hover:bg-linen-card focus-ring"
                >
                  <Sparkles
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-bronze-text"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block meta text-espresso">{d.hero.ghostServices}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-espresso-muted">
                      {d.hero.ghostServicesSub}
                    </span>
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={openSara}
                  className="flex items-center gap-2.5 rounded-2xl border border-bronze/30 bg-linen-card/50 px-4 py-3.5 text-start transition-colors duration-300 hover:border-bronze/60 hover:bg-linen-card focus-ring"
                >
                  <MessageCircle
                    size={16}
                    strokeWidth={1.5}
                    className="shrink-0 text-cherry"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block meta text-espresso">{d.hero.ghostSara}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-espresso-muted">
                      {d.hero.ghostSaraSub}
                    </span>
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 bg-linen/85 backdrop-blur-sm">
        <StatsStrip locale={locale} />
      </div>
    </section>
  );
}

/* ─────────────────────────── Floating tags ─────────────────────────── */

function FloatTag({
  label,
  value,
  sub,
  children,
  className = "",
  delay,
  reduce,
}: {
  label?: string;
  value?: string;
  sub?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: 18, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ delay: reduce ? 0 : delay, duration: 0.55, ease: EASE }}
      className={`pointer-events-auto absolute rounded-3xl glass px-4 py-3 ${className}`}
    >
      {children ?? (
        <>
          {label && <div className="meta mb-1.5 text-bronze-text">{label}</div>}
          {value && (
            <div className="font-serif text-lg italic leading-tight text-espresso">
              {value}
            </div>
          )}
          {sub && <div className="mt-1 text-[11px] text-espresso-muted">{sub}</div>}
        </>
      )}
    </motion.div>
  );
}

function LiveStatusTag({
  delay,
  reduce,
  openLabel,
  closedLabel,
}: {
  delay: number;
  reduce: boolean;
  openLabel: string;
  closedLabel: string;
}) {
  const status = useOpenStatus();

  return (
    <FloatTag delay={delay} reduce={reduce} className="top-36 ltr:right-6 rtl:left-6">
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          {status.ready && status.isOpen && !reduce && (
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6E8F7D] opacity-75" />
          )}
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              !status.ready
                ? "bg-espresso/25"
                : status.isOpen
                ? "bg-[#6E8F7D]"
                : "bg-cherry-tint"
            }`}
          />
        </span>
        <span className="text-[11px] text-espresso">
          {!status.ready ? "—" : status.isOpen ? openLabel : `${closedLabel} ${status.opensAt}`}
        </span>
      </div>
    </FloatTag>
  );
}

/* ─────────────────────────── Stats strip ─────────────────────────── */

function StatsStrip({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  /* Every figure is derived from real data — nothing invented. */
  const stats = [
    { value: TREATMENTS.length, suffix: "", label: d.hero.statServices },
    {
      value: new Date().getFullYear() - BUSINESS.founded,
      suffix: "",
      label: d.hero.statYears,
    },
    { value: LOCALES.length, suffix: "", label: d.hero.statLanguages },
    {
      value: Number(BUSINESS.rating.value),
      suffix: "★",
      label: d.hero.statRating,
      decimal: true,
    },
  ];

  return (
    <div
      ref={ref}
      className="relative z-10 grid grid-cols-2 border-t border-bronze/20 md:grid-cols-4"
    >
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`py-6 text-center ${
            i < stats.length - 1 ? "border-e border-bronze/15" : ""
          } ${i < 2 ? "border-b border-bronze/15 md:border-b-0" : ""}`}
        >
          <div className="font-serif text-2xl italic leading-none text-bronze-text tabular-nums">
            {/* The idle state renders the REAL figure, not 0. This is what ends up
                in the SSR HTML and what no-JS visitors and crawlers read — "0 Soins"
                would be a plainly false claim about the business. */}
            {inView ? (
              <Counter target={s.value} suffix={s.suffix} decimal={s.decimal} />
            ) : (
              <span>
                {s.decimal ? s.value.toFixed(1).replace(".", ",") : s.value}
                {s.suffix}
              </span>
            )}
          </div>
          <div className="meta mt-2.5 text-espresso-muted">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function Counter({
  target,
  suffix,
  decimal,
}: {
  target: number;
  suffix: string;
  decimal?: boolean;
}) {
  const [val, setVal] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1100);
      setVal(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, reduce]);

  return (
    <span>
      {decimal
        ? (reduce ? target : val).toFixed(1).replace(".", ",")
        : Math.floor(reduce ? target : val)}
      {suffix}
    </span>
  );
}
