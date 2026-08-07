"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import type { Treatment } from "@/data/treatments";
import type { Locale } from "@/lib/business";

export default function ServiceCard({
  treatment,
  index,
  locale,
  ctaLabel,
  isRtl = false,
}: {
  treatment: Treatment;
  index: number;
  locale: Locale;
  ctaLabel: string;
  isRtl?: boolean;
}) {
  return (
    <motion.li
      variants={{
        hidden: { opacity: 0, y: 22 },
        show: {
          opacity: 1,
          y: 0,
          transition: { type: "spring" as const, stiffness: 95, damping: 20 },
        },
      }}
    >
      <Link
        href={`/${locale}/soins/${treatment.slug}`}
        className="group relative block rounded-4xl border border-bronze/18 bg-linen-card/70 px-6 py-7 md:px-9 md:py-8 transition-all duration-500 hover:border-bronze/45 hover:bg-linen-card hover:shadow-ambient focus-ring"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-center">
          {/* Number */}
          <span
            aria-hidden="true"
            className="md:col-span-1 font-serif text-2xl text-bronze-text tabular-nums leading-none"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Title + description */}
          <div className="md:col-span-6">
            <h3 className="font-serif text-2xl md:text-[1.75rem] text-espresso leading-tight group-hover:text-cherry transition-colors duration-500">
              {treatment.name[locale]}
            </h3>
            <p className="mt-2 text-sm text-espresso-muted leading-relaxed max-w-[52ch]">
              {treatment.blurb[locale]}
            </p>
          </div>

          {/* Data bar */}
          <div className="md:col-span-3 flex items-center gap-5 md:gap-6">
            <span className="inline-flex items-center gap-1.5 meta text-espresso-muted">
              <Clock size={12} strokeWidth={1.5} aria-hidden="true" />
              {treatment.duration}
            </span>
            <span aria-hidden="true" className="w-1 h-1 rounded-full bg-bronze/60" />
            <span className="font-semibold text-espresso tabular-nums tracking-wide">
              {treatment.priceMad}
              <span className="meta text-espresso-muted ms-1.5">MAD</span>
            </span>
          </div>

          {/* Glide-in CTA (desktop) — reduced-motion users get a static fade. */}
          <div className="md:col-span-2 hidden md:flex justify-end overflow-hidden">
            <span className="inline-flex items-center gap-2 meta text-cherry whitespace-nowrap opacity-0 translate-x-4 transition-all duration-500 ease-liquid group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 motion-reduce:translate-x-0">
              {ctaLabel}
              <ArrowRight
                size={14}
                strokeWidth={1.5}
                aria-hidden="true"
                className={isRtl ? "rotate-180" : undefined}
              />
            </span>
          </div>

          {/* Mobile CTA — always visible, since there is no hover on touch. */}
          <span className="md:hidden inline-flex items-center gap-2 meta text-cherry pt-1">
            {ctaLabel}
            <ArrowRight
              size={14}
              strokeWidth={1.5}
              aria-hidden="true"
              className={isRtl ? "rotate-180" : undefined}
            />
          </span>
        </div>
      </Link>
    </motion.li>
  );
}
