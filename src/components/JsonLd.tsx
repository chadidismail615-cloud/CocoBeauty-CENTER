import { BUSINESS, type Locale } from "@/lib/business";

export default function JsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness"],
    "@id": "https://cocobeautybar.ma#salon",
    name: BUSINESS.legalName,
    image: "https://cocobeautybar.ma/og.jpg",
    url: "https://cocobeautybar.ma",
    telephone: BUSINESS.phone,
    priceRange: BUSINESS.priceRange,
    currenciesAccepted: "MAD",
    paymentAccepted: "Cash, Credit Card, Bank Transfer",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      postalCode: BUSINESS.address.postal,
      addressCountry: "MA",
      addressRegion: "Casablanca-Settat",
    },
    geo: { "@type": "GeoCoordinates", latitude: BUSINESS.geo.lat, longitude: BUSINESS.geo.lng },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Sunday",
        opens: "11:00",
        closes: "19:00",
      },
    ],
    // NOTE: `aggregateRating` intentionally omitted. Emitting review counts/ratings that
    // aren't backed by real, verifiable reviews violates Google's structured-data policy
    // and risks a manual action. Re-add ONLY when wired to live Google Business Profile
    // data (see src/data/reviewsData.ts).
    sameAs: [BUSINESS.socials.instagram, BUSINESS.socials.whatsapp],
    areaServed: { "@type": "City", name: "Casablanca" },
    makesOffer: [
      "Manucure Russe", "Nail Art", "Pédicure Médicale", "Lash Lift", "Brow Architecture", "Soin Visage Éclat", "Cocon VIP",
    ].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n }, priceCurrency: "MAD" })),
    inLanguage: locale,
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
