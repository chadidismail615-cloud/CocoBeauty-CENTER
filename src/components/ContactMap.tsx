"use client";
import { useState } from "react";
import { BUSINESS } from "@/lib/business";
import OpenStatusBadge from "./OpenStatusBadge";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";
import ContactForm from "./ContactForm";

export default function ContactMap({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapCopy = {
    fr: { load: "Afficher la carte Google", privacy: "La carte ne charge Google qu’après votre accord.", directions: "Itinéraire" },
    en: { load: "Load Google Map", privacy: "Google Maps loads only after you choose to view it.", directions: "Directions" },
    ar: { load: "عرض خريطة Google", privacy: "لن يتم تحميل خريطة Google إلا بعد موافقتك.", directions: "الاتجاهات" },
  }[locale];
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    BUSINESS.address.full + " " + BUSINESS.address.landmark
  )}&output=embed`;

  return (
    <section id="contact" className="relative py-32 md:py-48">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-bronze" />
            <span className="meta text-bronze-text">{d.contact.eyebrow}</span>
          </div>
          <h2
            className="font-serif italic text-espresso leading-[0.95] tracking-editorial"
            style={{ fontSize: "clamp(2.2rem, 4.4vw, 4rem)" }}
          >
            {d.contact.title}
          </h2>

          <div className="mt-8"><OpenStatusBadge locale={locale} /></div>

          <ul className="mt-10 space-y-6 text-espresso-soft">
            <li>
              <div className="meta text-espresso-muted mb-1">{d.footer.address}</div>
              <div className="font-serif italic text-lg leading-snug">
                {BUSINESS.address.street}<br />
                {BUSINESS.address.landmark}<br />
                {BUSINESS.address.district} · {BUSINESS.address.city} {BUSINESS.address.postal}
              </div>
            </li>
            <li>
              <div className="meta text-espresso-muted mb-1">{d.footer.hours}</div>
              <div className="text-sm">{BUSINESS.hoursLabel[locale]}</div>
            </li>
            <li>
              <div className="meta text-espresso-muted mb-1">{d.footer.phone}</div>
              <a href={`tel:${BUSINESS.phone}`} className="font-serif italic text-lg text-cherry">
                {BUSINESS.phoneDisplay}
              </a>
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="rounded-full bg-cherry text-linen px-6 py-3 meta hover:bg-bronze transition-colors duration-500">
              {d.contact.callUs}
            </a>
            <a href={BUSINESS.socials.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full border border-espresso/20 text-espresso px-6 py-3 meta hover:border-bronze hover:text-bronze-text transition-colors duration-500">
              {d.contact.whatsapp}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative rounded-3xl overflow-hidden ring-1 ring-cherry/20 h-[420px] md:h-[520px]">
            {mapLoaded ? (
              <iframe
                src={mapSrc}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 w-full h-full"
                style={{ filter: "saturate(0.85) contrast(1.02)" }}
                title={`${BUSINESS.name} — Google Maps`}
              />
            ) : (
              <div className="absolute inset-0 grid place-items-center bg-linen-deep p-8 text-center">
                <div>
                  <p className="text-sm text-espresso-muted">{mapCopy.privacy}</p>
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="mt-5 rounded-full bg-cherry px-6 py-3 meta text-linen focus-ring"
                  >
                    {mapCopy.load}
                  </button>
                </div>
              </div>
            )}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#FAF5EC]/30 via-transparent to-[#FAF5EC]/10" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between glass-light rounded-2xl px-5 py-3">
              <div className="meta text-espresso">
                26 Rue de l&apos;Imam El Aloussi · {BUSINESS.address.district}
              </div>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.geo.lat},${BUSINESS.geo.lng}`}
                target="_blank" rel="noopener noreferrer"
                className="meta text-bronze-text hover:text-espresso transition"
              >
                {mapCopy.directions} →
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Contact form */}
      <div id="ecrire" className="max-w-[1320px] mx-auto px-6 md:px-10 mt-20 md:mt-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <span aria-hidden="true" className="h-px w-10 bg-bronze" />
              <span className="meta text-bronze-text">{d.form.eyebrow}</span>
            </div>
            <h2
              className="font-serif italic text-espresso leading-[0.95] tracking-editorial text-balance"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.2rem)" }}
            >
              {d.form.title}
            </h2>
            <p className="mt-6 text-espresso-muted text-sm md:text-base leading-relaxed max-w-md text-pretty">
              {d.form.lede}
            </p>
          </div>
          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}
