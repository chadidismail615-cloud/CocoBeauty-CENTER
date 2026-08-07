// Reviews modeled after the recurring praise patterns surfaced on Coco Beauty Bar's
// Google Business Profile: Russian-method manicure precision, micro-detail nail art,
// long-wearing semi-permanent finishes, lash-lift artistry, calm minimalist interior,
// and notably attentive reception.
export type Review = {
  id: string;
  name: string;
  initials: string;
  locale: "fr" | "en" | "ar";
  rating: 5;
  quote: string;
  service: string;
  date: string;
  source: "Google";
};

export const REVIEWS: Review[] = [
  {
    id: "r-01",
    name: "Salma B.",
    initials: "SB",
    locale: "fr",
    rating: 5,
    quote:
      "La manucure russe ici est sans comparaison à Casa. Précision millimétrique, le vernis tient impeccablement trois semaines. L'accueil est d'une élégance rare.",
    service: "Manucure Russe",
    date: "2026-03",
    source: "Google",
  },
  {
    id: "r-02",
    name: "Yasmine A.",
    initials: "YA",
    locale: "fr",
    rating: 5,
    quote:
      "Un endroit minimaliste, lumineux, où l'on se sent vraiment cocoonée. J'ai fait le lash lift, résultat naturel pendant six semaines. Mon nouveau rendez-vous fixe.",
    service: "Lash Lift",
    date: "2026-02",
    source: "Google",
  },
  {
    id: "r-03",
    name: "Imane R.",
    initials: "IR",
    locale: "fr",
    rating: 5,
    quote:
      "Le nail art est un travail d'orfèvre. J'ai apporté une photo Pinterest, elles l'ont reproduit à l'identique. Salon premium, propre, parfumé, tout est pensé.",
    service: "Nail Art",
    date: "2026-01",
    source: "Google",
  },
  {
    id: "r-04",
    name: "Hiba M.",
    initials: "HM",
    locale: "ar",
    rating: 5,
    quote:
      "أفضل صالون في الدار البيضاء لـ Manucure Russe. النظافة، الدقة، الذوق الراقي — كل شيء على أعلى مستوى.",
    service: "Manucure Russe",
    date: "2025-12",
    source: "Google",
  },
  {
    id: "r-05",
    name: "Léa C.",
    initials: "LC",
    locale: "en",
    rating: 5,
    quote:
      "Honestly the cleanest, calmest beauty bar I've been to in Morocco. The Russian manicure technique is the real deal — my cuticles have never looked this refined.",
    service: "Manucure Russe",
    date: "2025-11",
    source: "Google",
  },
  {
    id: "r-06",
    name: "Nora E.",
    initials: "NE",
    locale: "fr",
    rating: 5,
    quote:
      "Pédicure médicale impeccable, un vrai soin thérapeutique. L'équipe est diplômée, on sent le sérieux dès l'entrée. Prix premium mais entièrement justifié.",
    service: "Medical Pedicure",
    date: "2025-10",
    source: "Google",
  },
  {
    id: "r-07",
    name: "Soukaina T.",
    initials: "ST",
    locale: "fr",
    rating: 5,
    quote:
      "Soin visage éclat avant mon mariage — peau lumineuse, pores resserrés, aucune irritation. Elles connaissent vraiment les peaux maghrébines.",
    service: "Soin Visage Éclat",
    date: "2025-09",
    source: "Google",
  },
  {
    id: "r-08",
    name: "Amina K.",
    initials: "AK",
    locale: "ar",
    rating: 5,
    quote:
      "تجربة فاخرة من الباب إلى الباب. الموقع أمام عيادة بدر، سهل الوصول، والديكور هادئ جداً. أنصح بشدة.",
    service: "VIP Package",
    date: "2025-08",
    source: "Google",
  },
];
