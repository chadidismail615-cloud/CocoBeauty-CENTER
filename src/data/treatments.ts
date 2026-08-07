export type Treatment = {
  id: string;
  pillar: "nails" | "lash" | "skin" | "package";
  name: { fr: string; en: string; ar: string };
  blurb: { fr: string; en: string; ar: string };
  duration: string;
  priceMad: number;
  hueFrom: string;
  hueTo: string;
};

export const TREATMENTS: Treatment[] = [
  {
    id: "manucure-russe",
    pillar: "nails",
    name: {
      fr: "Manucure Russe",
      en: "Russian Manicure",
      ar: "مانيكير روسي",
    },
    blurb: {
      fr: "Technique e-file haute précision, finitions semi-permanentes longue tenue.",
      en: "High-precision e-file technique, long-wear semi-permanent finishes.",
      ar: "تقنية الدقة العالية بأدوات إلكترونية، طلاء شبه دائم يدوم طويلاً.",
    },
    duration: "90 min",
    priceMad: 380,
    hueFrom: "#3A1F22",
    hueTo: "#9B6B5C",
  },
  {
    id: "nail-art",
    pillar: "nails",
    name: { fr: "Nail Art Sur-Mesure", en: "Bespoke Nail Art", ar: "فن الأظافر المخصص" },
    blurb: {
      fr: "Compositions micro-détaillées, encres or et nacre, inspirations couture.",
      en: "Micro-detailed compositions, gold and nacre inks, couture inspirations.",
      ar: "تصاميم بتفاصيل دقيقة، أحبار ذهبية وصدفية، إلهام راقي.",
    },
    duration: "+45 min",
    priceMad: 220,
    hueFrom: "#2A1820",
    hueTo: "#C9A977",
  },
  {
    id: "medical-pedicure",
    pillar: "nails",
    name: { fr: "Pédicure Médicale", en: "Medical Pedicure", ar: "باديكير طبي" },
    blurb: {
      fr: "Soin podologique thérapeutique, instruments stérilisés à l'autoclave.",
      en: "Therapeutic podiatry care, autoclave-sterilized instruments.",
      ar: "عناية علاجية للأقدام، أدوات معقمة بأوتوكلاف.",
    },
    duration: "75 min",
    priceMad: 450,
    hueFrom: "#1D2A28",
    hueTo: "#7B9F8E",
  },
  {
    id: "lash-lift",
    pillar: "lash",
    name: { fr: "Lash Lift Premium", en: "Premium Lash Lift", ar: "رفع الرموش بريميوم" },
    blurb: {
      fr: "Rehaussement keratine 6 semaines, sérum nourrissant inclus.",
      en: "6-week keratin lift, nourishing serum included.",
      ar: "رفع كيراتيني لمدة 6 أسابيع، يشمل مصلًا مغذيًا.",
    },
    duration: "60 min",
    priceMad: 550,
    hueFrom: "#2A1F1A",
    hueTo: "#E3C79E",
  },
  {
    id: "brow-design",
    pillar: "lash",
    name: { fr: "Architecture du Regard", en: "Brow Architecture", ar: "هندسة الحاجبين" },
    blurb: {
      fr: "Dessin sourcils sur-mesure, teinture végétale, finition cire tiède.",
      en: "Bespoke brow design, plant-based tint, warm-wax finish.",
      ar: "تصميم حواجب مخصص، صبغة نباتية، شمع دافئ.",
    },
    duration: "45 min",
    priceMad: 280,
    hueFrom: "#1E1A22",
    hueTo: "#8C6E92",
  },
  {
    id: "soin-eclat",
    pillar: "skin",
    name: { fr: "Soin Visage Éclat", en: "Radiance Facial", ar: "علاج الوجه المشرق" },
    blurb: {
      fr: "Protocole hydratation + LED, adapté aux peaux maghrébines.",
      en: "Hydration + LED protocol, calibrated for Maghreb skin tones.",
      ar: "بروتوكول ترطيب + LED، مخصص لبشرة المغرب.",
    },
    duration: "75 min",
    priceMad: 680,
    hueFrom: "#2A201A",
    hueTo: "#F1DFBE",
  },
  {
    id: "cocon-vip",
    pillar: "package",
    name: { fr: "Rituel Cocon VIP", en: "Cocon VIP Ritual", ar: "طقوس كوكون VIP" },
    blurb: {
      fr: "Manucure russe + pédicure + soin visage + champagne. Salon privatisé 3h.",
      en: "Russian manicure + pedicure + facial + champagne. 3h private salon.",
      ar: "مانيكير روسي + باديكير + علاج الوجه + شمبانيا. صالون خاص 3 ساعات.",
    },
    duration: "3 h",
    priceMad: 1800,
    hueFrom: "#1A0F14",
    hueTo: "#E3C79E",
  },
];
