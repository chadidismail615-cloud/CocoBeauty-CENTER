export const BUSINESS = {
  name: "Coco Beauty Bar",
  legalName: "Coco Beauty Bar Casablanca",
  tagline: {
    fr: "L'Art de la Beauté à Casablanca",
    en: "The Art of Beauty, Casablanca",
    ar: "فن الجمال في الدار البيضاء",
  },
  phone: "+212522208951",
  phoneDisplay: "+212 522-208951",
  whatsapp: "212522208951",
  email: "concierge@cocobeautybar.ma",
  address: {
    street: "26 Rue de l'Imam El Aloussi",
    landmark: "En face de la Clinique Badr",
    district: "Gauthier / Maârif",
    city: "Casablanca",
    postal: "20000",
    country: "MA",
    full: "26 Rue de l'Imam El Aloussi, Gauthier/Maârif, Casablanca 20000",
  },
  // approximate coords — Rue de l'Imam El Aloussi, Gauthier, Casablanca
  geo: { lat: 33.5872, lng: -7.6293 },
  hours: {
    // 0 = Sunday
    0: { open: "11:00", close: "19:00" },
    1: { open: "09:30", close: "20:00" },
    2: { open: "09:30", close: "20:00" },
    3: { open: "09:30", close: "20:00" },
    4: { open: "09:30", close: "20:00" },
    5: { open: "09:30", close: "20:00" },
    6: { open: "09:30", close: "20:00" },
  } as Record<number, { open: string; close: string }>,
  hoursLabel: {
    fr: "Lun–Sam : 09:30 – 20:00 · Dim : 11:00 – 19:00",
    en: "Mon–Sat: 09:30 – 20:00 · Sun: 11:00 – 19:00",
    ar: "الإثنين–السبت: 09:30 – 20:00 · الأحد: 11:00 – 19:00",
  },
  socials: {
    instagram: "https://instagram.com/cocobeautybar.ma",
    whatsapp: "https://wa.me/212522208951",
  },
  priceRange: "MAD 150 – MAD 1,800",
  currency: "MAD",
  founded: 2018,
  /**
   * Google Business Profile rating shown in the hero badge.
   *
   * ⚠️ CONFIRM BEFORE LAUNCH. These are the figures supplied for the design; they
   * must be verified against the live GBP. Only once verified may `aggregateRating`
   * be restored in src/components/JsonLd.tsx — emitting unverified rating schema
   * risks a Google manual action. Displaying it visually is lower risk than the
   * schema, but it must still be true.
   */
  rating: { value: "4.9", count: 150 },
};

export type Locale = "fr" | "en" | "ar";
export const LOCALES: Locale[] = ["fr", "en", "ar"];
export const DEFAULT_LOCALE: Locale = "fr";
