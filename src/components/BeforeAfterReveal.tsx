"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

export default function BeforeAfterReveal({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(50);
  const [dragging, setDragging] = useState(false);
  const clipPath = useTransform(x, (v) => `polygon(0 0, ${v}% 0, ${v}% 100%, 0 100%)`);
  const left = useTransform(x, (v) => `${v}%`);

  const move = (clientX: number) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    x.set(Math.max(2, Math.min(98, pct)));
  };

  return (
    <section className="relative py-32 md:py-48">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-champagne/70" />
            <span className="text-[11px] tracking-whisper uppercase text-champagne">{d.reveal.eyebrow}</span>
          </div>
          <h2
            className="font-serif italic text-alabaster leading-[0.95] tracking-editorial"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.2rem)" }}
          >
            {d.reveal.title}
          </h2>
          <p className="mt-5 text-alabaster/60 text-base md:text-lg max-w-md">{d.reveal.sub}</p>
        </div>

        <div
          ref={ref}
          onPointerDown={(e) => { setDragging(true); move(e.clientX); }}
          onPointerMove={(e) => dragging && move(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          className="relative w-full aspect-[16/10] md:aspect-[21/9] rounded-3xl overflow-hidden cursor-ew-resize ring-1 ring-champagne/20 select-none"
        >
          <Image
            src="https://images.unsplash.com/photo-1604948501466-4e9c339b9c24?auto=format&fit=crop&w=1600&q=80"
            alt="Avant — ongles naturels sans soin"
            fill
            sizes="(max-width: 768px) 100vw, 1320px"
            className="object-cover"
            style={{ filter: "grayscale(0.55) brightness(0.92) contrast(1.02)" }}
          />
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1600&q=80"
              alt="Après — manucure russe finition miroir Coco Beauty Bar"
              fill
              sizes="(max-width: 768px) 100vw, 1320px"
              className="object-cover"
            />
          </motion.div>
          <motion.div style={{ left }} className="absolute top-0 bottom-0 -translate-x-1/2 w-px bg-champagne pointer-events-none">
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-14 h-14 rounded-full glass-light flex items-center justify-center text-velvet">
              <span className="text-xs tracking-whisper">←→</span>
            </div>
          </motion.div>
          <div className="absolute top-4 left-4 text-[10px] tracking-whisper uppercase text-white/85 bg-black/35 backdrop-blur px-3 py-1.5 rounded-full">Before</div>
          <div className="absolute top-4 right-4 text-[10px] tracking-whisper uppercase text-[#F1DFBE] bg-black/35 backdrop-blur px-3 py-1.5 rounded-full">After</div>
        </div>
      </div>
    </section>
  );
}
