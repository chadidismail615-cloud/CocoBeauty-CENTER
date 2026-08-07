"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import { BUSINESS } from "@/lib/business";

const HERO_IMG_LEFT =
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80";
const HERO_IMG_RIGHT =
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80";

export default function Hero3D({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section className="relative min-h-[92vh] w-full pt-36 md:pt-44 pb-24 md:pb-32 overflow-hidden">
      <div className="relative max-w-[1280px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <span className="h-px w-12 bg-champagne/70" />
          <span className="text-[11px] tracking-whisper uppercase text-champagne">{d.hero.kicker}</span>
          <span className="h-px w-12 bg-champagne/70" />
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
          }}
          className="font-serif text-alabaster text-center leading-[0.92] tracking-editorial text-balance"
          style={{ fontSize: "clamp(3rem, 8vw, 8.4rem)" }}
        >
          {[d.hero.titlePre, d.hero.titleHighlight, d.hero.titlePost].map((w, i) => (
            <motion.span
              key={i}
              variants={{
                hidden: { y: 60, opacity: 0 },
                show: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
              }}
              className={`block ${i === 1 ? "italic champagne-text" : ""}`}
            >
              {w}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mx-auto mt-8 max-w-xl text-center text-alabaster/65 text-base md:text-lg leading-relaxed"
        >
          {d.hero.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={BUSINESS.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-full bg-alabaster text-velvet px-7 py-4 text-sm uppercase tracking-whisper font-medium hover:bg-champagne hover:text-velvet transition-colors duration-500 elevate"
          >
            {d.hero.ctaPrimary}
          </a>
          <a
            href="#treatments"
            className="rounded-full border border-alabaster/30 text-alabaster px-7 py-4 text-sm uppercase tracking-whisper hover:border-champagne hover:text-champagne transition-colors duration-500"
          >
            {d.hero.ctaSecondary}
          </a>
        </motion.div>

        {/* floating editorial frames */}
        <div className="relative mt-16 md:mt-20 grid grid-cols-12 gap-5 items-start">
          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="col-span-6 md:col-span-3 aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-champagne/15 elevate"
          >
            <Image
              src={HERO_IMG_LEFT}
              alt="Cabine de soins Coco Beauty Bar à Maârif, Casablanca"
              fill
              priority
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </motion.figure>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.4 }}
            className="hidden md:flex col-span-6 flex-col items-center justify-center pt-12"
          >
            <div className="text-[11px] tracking-whisper uppercase text-alabaster/45">Maârif · Bourgogne</div>
            <div className="mt-2 text-[11px] tracking-whisper uppercase text-champagne">Face Clinique Badr</div>
            <div className="mt-2 text-[11px] tracking-whisper uppercase text-alabaster/45">Concierge VIP</div>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="col-span-6 md:col-span-3 aspect-[3/4] rounded-2xl overflow-hidden ring-1 ring-champagne/15 elevate md:translate-y-10"
          >
            <Image
              src={HERO_IMG_RIGHT}
              alt="Portrait éditorial — manucure russe et lash lift signature Coco Beauty Bar"
              fill
              priority
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
            />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
