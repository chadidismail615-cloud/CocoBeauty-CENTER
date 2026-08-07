"use client";
import { BUSINESS } from "@/lib/business";
import OpenStatusBadge from "./OpenStatusBadge";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";
import BookingCalendar from "./BookingCalendar";

export default function ContactMap({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    BUSINESS.address.full + " " + BUSINESS.address.landmark
  )}&output=embed`;

  return (
    <section id="contact" className="relative py-32 md:py-48">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-champagne/70" />
            <span className="text-[11px] tracking-whisper uppercase text-champagne">{d.contact.eyebrow}</span>
          </div>
          <h2
            className="font-serif italic text-alabaster leading-[0.95] tracking-editorial"
            style={{ fontSize: "clamp(2.2rem, 4.4vw, 4rem)" }}
          >
            {d.contact.title}
          </h2>

          <div className="mt-8"><OpenStatusBadge locale={locale} /></div>

          <ul className="mt-10 space-y-6 text-alabaster/80">
            <li>
              <div className="text-[10px] tracking-whisper uppercase text-alabaster/40 mb-1">{d.footer.address}</div>
              <div className="font-serif italic text-lg leading-snug">
                {BUSINESS.address.street}<br />
                {BUSINESS.address.landmark}<br />
                {BUSINESS.address.district} · {BUSINESS.address.city} {BUSINESS.address.postal}
              </div>
            </li>
            <li>
              <div className="text-[10px] tracking-whisper uppercase text-alabaster/40 mb-1">{d.footer.hours}</div>
              <div className="text-sm">{BUSINESS.hoursLabel[locale]}</div>
            </li>
            <li>
              <div className="text-[10px] tracking-whisper uppercase text-alabaster/40 mb-1">{d.footer.phone}</div>
              <a href={`tel:${BUSINESS.phone}`} className="font-serif italic text-lg champagne-text">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="rounded-full bg-alabaster text-velvet px-6 py-3 text-xs uppercase tracking-whisper hover:bg-champagne transition-colors duration-500">
              {d.contact.callUs}
            </a>
            <a href={BUSINESS.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-alabaster/30 text-alabaster px-6 py-3 text-xs uppercase tracking-whisper hover:border-champagne hover:text-champagne transition-colors duration-500">
              {d.contact.whatsapp}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-3xl overflow-hidden ring-1 ring-champagne/20 h-[420px] md:h-[520px]">
            <iframe
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              style={{ filter: "saturate(0.85) contrast(1.02)" }}
              title="Coco Beauty Bar map"
            />
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#FAF5EC]/30 via-transparent to-[#FAF5EC]/10" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between glass-light rounded-2xl px-5 py-3">
              <div className="text-[11px] tracking-whisper uppercase text-alabaster">
                26 Rue de l&apos;Imam El Aloussi · {BUSINESS.address.district}
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.geo.lat},${BUSINESS.geo.lng}`}
                target="_blank" rel="noopener noreferrer"
                className="text-[11px] tracking-whisper uppercase text-champagne hover:text-alabaster transition"
              >
                Itinéraire →
              </a>
            </div>
          </div>

          <div className="mt-8"><BookingCalendar locale={locale} /></div>
        </div>
      </div>
    </section>
  );
}
