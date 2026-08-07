import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/business";

const SITE = "https://cocobeautybar.ma";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return LOCALES.map((locale) => ({
    url: `${SITE}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: locale === "fr" ? 1 : 0.8,
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, `${SITE}/${l}`])),
    },
  }));
}
