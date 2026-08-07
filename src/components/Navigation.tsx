"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { BUSINESS, type Locale, LOCALES } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import { useState, useEffect } from "react";

export default function Navigation({ locale }: { locale: Locale }) {
  const dict = getDict(locale);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,1180px)]"
    >
      <div
        className={`flex items-center justify-between px-5 md:px-7 py-3 md:py-4 rounded-full glass-light transition-all duration-700 ${
          scrolled ? "bg-velvet/85 elevate" : "bg-velvet/55"
        }`}
      >
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <span className="font-serif italic text-xl md:text-2xl text-alabaster tracking-editorial">Coco</span>
          <span className="text-[10px] tracking-whisper uppercase text-champagne hidden md:inline">Beauty Bar</span>
        </Link>

        <ul className="hidden md:flex items-center gap-7 text-[13px] uppercase tracking-whisper text-alabaster/80">
          <li><Link href={`/${locale}/soins`} className="hover:text-champagne transition-colors">{dict.nav.treatments}</Link></li>
          {/* Absolute, not bare anchors — these must also work from /soins/* pages. */}
          <li><Link href={`/${locale}#team`} className="hover:text-champagne transition-colors">{dict.nav.team}</Link></li>
          <li><Link href={`/${locale}#reviews`} className="hover:text-champagne transition-colors">{dict.nav.reviews}</Link></li>
          <li><Link href={`/${locale}#contact`} className="hover:text-champagne transition-colors">{dict.nav.contact}</Link></li>
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <div className="hidden sm:flex items-center gap-1 text-[11px] uppercase tracking-whisper text-alabaster/60">
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                className={`px-2 py-1 rounded-full transition-colors ${
                  l === locale ? "text-champagne bg-champagne/10" : "hover:text-alabaster"
                }`}
              >{l.toUpperCase()}</Link>
            ))}
          </div>
          <a
            href={BUSINESS.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-alabaster text-velvet px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[12px] uppercase tracking-whisper font-medium hover:bg-champagne transition-colors duration-500"
          >
            {dict.nav.book}
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
