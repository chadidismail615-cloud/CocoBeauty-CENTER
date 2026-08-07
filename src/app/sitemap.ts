import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/business";
import { TREATMENTS } from "@/data/treatments";

const SITE = "https://cocobeautybar.ma";

/** Builds the hreflang alternates block for a path suffix shared across locales. */
const altsFor = (suffix: string) => ({
  languages: Object.fromEntries(
    LOCALES.map((l) => [l, `${SITE}/${l}${suffix}`])
  ),
});

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const home = LOCALES.map((locale) => ({
    url: `${SITE}/${locale}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: locale === "fr" ? 1 : 0.8,
    alternates: altsFor(""),
  }));

  const hub = LOCALES.map((locale) => ({
    url: `${SITE}/${locale}/soins`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: locale === "fr" ? 0.9 : 0.7,
    alternates: altsFor("/soins"),
  }));

  const services = LOCALES.flatMap((locale) =>
    TREATMENTS.map((t) => ({
      url: `${SITE}/${locale}/soins/${t.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: locale === "fr" ? 0.8 : 0.6,
      alternates: altsFor(`/soins/${t.slug}`),
    }))
  );

  return [...home, ...hub, ...services];
}
