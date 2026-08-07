"use client";
import { motion } from "framer-motion";
import { TEAM } from "@/data/team";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

export default function TeamSection({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <section id="team" className="relative py-32 md:py-48">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-14 md:mb-20">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-champagne/70" />
            <span className="text-[11px] tracking-whisper uppercase text-champagne">{d.team.eyebrow}</span>
          </div>
          <h2
            className="font-serif italic text-alabaster leading-[0.95] tracking-editorial"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.2rem)" }}
          >
            {d.team.title}
          </h2>
        </div>

        <div className="grid grid-flow-dense grid-cols-12 gap-5">
          {TEAM.map((m, i) => {
            const layouts = [
              "col-span-12 md:col-span-7 md:row-span-2 h-[520px]",
              "col-span-12 md:col-span-5 h-[250px]",
              "col-span-12 md:col-span-5 h-[250px]",
              "col-span-12 md:col-span-12 h-[280px]",
            ];
            return (
              <motion.article
                key={m.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`relative rounded-3xl overflow-hidden ring-1 ring-alabaster/8 elevate group ${layouts[i]}`}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/photo-${
                      [
                        "1487412947147-5cebf100ffc2",
                        "1573496359142-b8d87734a5a2",
                        "1605497788044-5a32c7078486",
                        "1594744803329-e58b31de8bf5",
                      ][i % 4]
                    }?auto=format&fit=crop&w=1200&q=80)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "contrast(1.05) saturate(1.05)",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/85 via-[#1a1410]/25 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-rose-emerald/10 via-transparent to-champagne/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                <div className="absolute top-5 left-5 w-12 h-12 rounded-full glass-light flex items-center justify-center text-[#8E6735] font-serif text-sm">
                  {m.initials}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="text-[10px] tracking-whisper uppercase text-[#F1DFBE] mb-2">
                    {m.yearsExp}+ ans · {m.id.split("-")[0]}
                  </div>
                  <h3 className="font-serif italic text-white text-xl md:text-2xl leading-tight">
                    {m.role[locale]}
                  </h3>
                  <p className="mt-2 text-white/70 text-sm leading-relaxed max-w-md">
                    {m.speciality[locale]}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
