export type StaffRole = {
  id: string;
  role: { fr: string; en: string; ar: string };
  initials: string;
  speciality: { fr: string; en: string; ar: string };
  yearsExp: number;
  imageSeed: string;
};

export const TEAM: StaffRole[] = [
  {
    id: "specialist-manucure-russe",
    role: {
      fr: "Spécialiste Manucure Russe",
      en: "Russian Manicure Specialist",
      ar: "أخصائية المانيكير الروسي",
    },
    initials: "MR",
    speciality: {
      fr: "Formée à Moscou — technique e-file et nail art éditorial.",
      en: "Moscow-trained — e-file technique and editorial nail art.",
      ar: "مدربة في موسكو — تقنية e-file وفن الأظافر الراقي.",
    },
    yearsExp: 8,
    imageSeed: "nailtech-portrait",
  },
  {
    id: "tech-regard-lash",
    role: {
      fr: "Tech. Regard & Lash Lift",
      en: "Brow & Lash Lift Technician",
      ar: "تقنية الحواجب ورفع الرموش",
    },
    initials: "LL",
    speciality: {
      fr: "Architecture du regard, lash lift keratine, teinture végétale.",
      en: "Brow architecture, keratin lash lift, plant-based tints.",
      ar: "هندسة الحواجب، رفع الرموش بالكيراتين، الصبغة النباتية.",
    },
    yearsExp: 6,
    imageSeed: "brow-artist",
  },
  {
    id: "expert-visage",
    role: {
      fr: "Expert Soins Visage",
      en: "Facial Care Expert",
      ar: "خبيرة العناية بالوجه",
    },
    initials: "SV",
    speciality: {
      fr: "Protocoles LED, hydratation profonde, peaux sensibles & maghrébines.",
      en: "LED protocols, deep hydration, sensitive & Maghreb skin tones.",
      ar: "بروتوكولات LED، ترطيب عميق، بشرة حساسة ومغربية.",
    },
    yearsExp: 10,
    imageSeed: "esthetician",
  },
  {
    id: "spa-concierge",
    role: {
      fr: "Spa Concierge",
      en: "Spa Concierge",
      ar: "كونسيرج السبا",
    },
    initials: "CG",
    speciality: {
      fr: "Orchestre votre rituel : accueil VIP, planning, anticipation discrète.",
      en: "Curates your ritual: VIP welcome, scheduling, discreet anticipation.",
      ar: "تنظم رحلتك: استقبال VIP، جدولة، اهتمام راقٍ.",
    },
    yearsExp: 5,
    imageSeed: "concierge",
  },
];
