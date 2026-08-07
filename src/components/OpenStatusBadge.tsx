"use client";
import { BUSINESS } from "@/lib/business";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";

function toMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export default function OpenStatusBadge({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setMounted(true);
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!mounted || !now) {
    return (
      <div className="inline-flex items-center gap-3 glass rounded-full px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-alabaster/30" />
        <span className="text-[11px] tracking-whisper uppercase text-alabaster/60">—</span>
      </div>
    );
  }

  const day = now.getDay();
  const today = BUSINESS.hours[day];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isOpen = today && nowMin >= toMinutes(today.open) && nowMin < toMinutes(today.close);
  const tomorrow = BUSINESS.hours[(day + 1) % 7];

  return (
    <div className="inline-flex items-center gap-3 glass rounded-full px-4 py-2.5">
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
            isOpen ? "bg-[#7B9F8E] animate-ping" : "bg-rose-smoke"
          }`}
        />
        <span
          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
            isOpen ? "bg-[#7B9F8E]" : "bg-rose-smoke"
          }`}
        />
      </span>
      <span className="text-[11px] tracking-whisper uppercase text-alabaster">
        {isOpen ? d.contact.open : `${d.contact.closed} ${d.contact.tomorrow} ${tomorrow.open}`}
      </span>
    </div>
  );
}
