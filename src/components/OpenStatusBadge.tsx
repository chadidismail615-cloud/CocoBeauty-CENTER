"use client";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import { getCasablancaStatus } from "@/lib/useOpenStatus";

export default function OpenStatusBadge({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const first = window.setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (!now) {
    return (
      <div className="inline-flex items-center gap-3 glass rounded-full px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-espresso/25" />
        <span className="meta text-espresso-muted">—</span>
      </div>
    );
  }

  const status = getCasablancaStatus(now);

  return (
    <div className="inline-flex items-center gap-3 glass rounded-full px-4 py-2.5">
      <span className="relative flex h-2.5 w-2.5">
        <span
          className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
            status.isOpen ? "bg-[#7B9F8E] animate-ping" : "bg-rose-smoke"
          }`}
        />
        <span
          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
            status.isOpen ? "bg-[#7B9F8E]" : "bg-rose-smoke"
          }`}
        />
      </span>
      <span className="meta text-espresso">
        {status.isOpen
          ? d.contact.open
          : `${d.contact.closed} ${status.opensToday ? "" : d.contact.tomorrow} ${status.opensAt}`}
      </span>
    </div>
  );
}
