/**
 * Public Google reviews verified against the Coco Beauty Bar Casablanca profile
 * on 2026-08-09. Keep excerpts short and link back to the source profile.
 */
export type Review = {
  id: string;
  name: string;
  initials: string;
  rating: 1 | 2 | 3 | 4 | 5;
  excerpt: string;
  relativeDate: string;
};

export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps?cid=7761090395654282678";

export const GOOGLE_RATING = {
  value: "4.7",
  count: 354,
  verifiedAt: "2026-08-09",
} as const;

export const REVIEWS: Review[] = [
  {
    id: "google-ambre",
    name: "Ambre",
    initials: "A",
    rating: 5,
    excerpt: "L’accueil est chaleureux, l’équipe est douce et professionnelle.",
    relativeDate: "Il y a 4 semaines",
  },
  {
    id: "google-jessica-cendoya",
    name: "Jessica Cendoya",
    initials: "JC",
    rating: 5,
    excerpt: "Une équipe minutieuse et attentive, pour un résultat soigné.",
    relativeDate: "Il y a un mois",
  },
  {
    id: "google-chemsy",
    name: "Chemsy",
    initials: "C",
    rating: 5,
    excerpt: "L’équipe est toujours accueillante, le résultat est impeccable.",
    relativeDate: "Il y a 2 semaines",
  },
  {
    id: "google-ghalia-benrahal",
    name: "Ghalia Benrahal",
    initials: "GB",
    rating: 5,
    excerpt: "Accueil chaleureux. Prestation professionnelle et salon très propre.",
    relativeDate: "Il y a 4 semaines",
  },
  {
    id: "google-aya-elattar",
    name: "Aya Elattar",
    initials: "AE",
    rating: 5,
    excerpt: "Les esthéticiennes travaillent très minutieusement.",
    relativeDate: "Il y a 3 mois",
  },
  {
    id: "google-renee-mahfoda",
    name: "Renee Mahfoda",
    initials: "RM",
    rating: 5,
    excerpt: "Le personnel est expérimenté et tellement gentil.",
    relativeDate: "Il y a 9 mois",
  },
];
