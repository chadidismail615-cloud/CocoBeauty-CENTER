import { BUSINESS, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";

export default function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  return (
    <footer className="relative border-t border-alabaster/8 mt-16">
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-2 md:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-5">
          <div className="font-serif italic text-alabaster text-4xl md:text-5xl tracking-editorial">Coco</div>
          <div className="text-[11px] tracking-whisper uppercase text-champagne mt-1">Beauty Bar · Casablanca</div>
          <p className="mt-6 text-alabaster/55 text-sm max-w-sm leading-relaxed">
            {BUSINESS.tagline[locale]}.
          </p>
        </div>
        <div className="col-span-1 md:col-span-3">
          <div className="text-[10px] tracking-whisper uppercase text-alabaster/40 mb-3">{d.footer.address}</div>
          <div className="text-sm text-alabaster/80 leading-relaxed">
            {BUSINESS.address.street}<br />
            {BUSINESS.address.landmark}<br />
            {BUSINESS.address.district}
          </div>
        </div>
        <div className="col-span-1 md:col-span-2">
          <div className="text-[10px] tracking-whisper uppercase text-alabaster/40 mb-3">{d.footer.hours}</div>
          <div className="text-sm text-alabaster/80 leading-relaxed">
            {BUSINESS.hoursLabel[locale]}
          </div>
        </div>
        <div className="col-span-2 md:col-span-2">
          <div className="text-[10px] tracking-whisper uppercase text-alabaster/40 mb-3">Contact</div>
          <a href={`tel:${BUSINESS.phone}`} className="block champagne-text font-serif italic text-lg">
            {BUSINESS.phoneDisplay}
          </a>
          <a href={BUSINESS.socials.instagram} className="block text-sm text-alabaster/70 mt-2 hover:text-champagne">Instagram</a>
          <a href={BUSINESS.socials.whatsapp} className="block text-sm text-alabaster/70 mt-1 hover:text-champagne">WhatsApp</a>
        </div>
      </div>
      <div className="border-t border-alabaster/8">
        <div className="max-w-[1320px] mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center justify-between text-[11px] tracking-whisper uppercase text-alabaster/40">
          <span>© {new Date().getFullYear()} Coco Beauty Bar · {d.footer.rights}</span>
          <span>{d.footer.privacy}</span>
        </div>
      </div>
    </footer>
  );
}
