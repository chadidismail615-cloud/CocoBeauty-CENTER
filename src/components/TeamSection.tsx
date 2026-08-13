"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TEAM } from "@/data/team";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";

const COPY = {
  fr: { note: "Portraits d’illustration — les noms et profils définitifs seront ajoutés après validation.", pending: "Profil à confirmer" },
  en: { note: "Illustrative portraits — final names and profiles will be added after approval.", pending: "Profile to be confirmed" },
  ar: { note: "صور توضيحية — ستُضاف الأسماء والملفات النهائية بعد اعتمادها.", pending: "الملف قيد التأكيد" },
} as const;

const PORTRAITS = [
  "1487412947147-5cebf100ffc2",
  "1573496359142-b8d87734a5a2",
  "1605497788044-5a32c7078486",
  "1594744803329-e58b31de8bf5",
];

export default function TeamSection({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const copy = COPY[locale];

  return (
    <section id="team" className="relative py-32 md:py-48">
      <div className="mx-auto max-w-[1320px] px-6 md:px-10">
        <div className="mb-14 max-w-2xl md:mb-20">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-bronze" />
            <span className="meta text-bronze-text">{d.team.eyebrow}</span>
          </div>
          <h2
            className="font-serif italic leading-[0.95] tracking-editorial text-espresso"
            style={{ fontSize: "clamp(2.2rem, 4.6vw, 4.2rem)" }}
          >
            {d.team.title}
          </h2>
          <p className="mt-5 max-w-xl text-xs leading-relaxed text-espresso-muted">{copy.note}</p>
        </div>

        <div className="grid grid-flow-dense grid-cols-12 gap-5">
          {TEAM.map((member, index) => {
            const layouts = [
              "col-span-12 md:col-span-7 md:row-span-2 h-[480px] md:h-[520px]",
              "col-span-12 md:col-span-5 h-[300px] md:h-[250px]",
              "col-span-12 md:col-span-5 h-[300px] md:h-[250px]",
              "col-span-12 h-[320px] md:h-[280px]",
            ];
            return (
              <motion.article
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                className={`group relative overflow-hidden rounded-3xl ring-1 ring-bronze/20 elevate ${layouts[index]}`}
              >
                <Image
                  src={`https://images.unsplash.com/photo-${PORTRAITS[index]}?auto=format&fit=crop&w=1200&q=80`}
                  alt=""
                  fill
                  sizes={index === 0 ? "(max-width: 768px) 100vw, 58vw" : "(max-width: 768px) 100vw, 42vw"}
                  className="object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410]/85 via-[#1a1410]/20 to-transparent" />
                <div className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-full glass-light font-serif text-sm text-[#8E6735]">
                  {member.initials}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="meta mb-2 text-[#F1DFBE]">{copy.pending}</div>
                  <h3 className="font-serif text-xl italic leading-tight text-white md:text-2xl">
                    {member.role[locale]}
                  </h3>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
