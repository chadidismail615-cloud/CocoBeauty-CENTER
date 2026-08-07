import Link from "next/link";
import type { Locale } from "@/lib/business";

export type Crumb = { label: string; href?: string };

/**
 * Renders the visible breadcrumb trail plus its matching BreadcrumbList JSON-LD.
 * The last crumb is the current page and is never a link.
 */
export default function Breadcrumbs({
  locale,
  crumbs,
}: {
  locale: Locale;
  crumbs: Crumb[];
}) {
  const site = "https://cocobeautybar.ma";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site}${c.href}` } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav
        aria-label={locale === "ar" ? "مسار التنقل" : locale === "en" ? "Breadcrumb" : "Fil d'Ariane"}
        className="text-[11px] tracking-whisper uppercase text-alabaster/50"
      >
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((c, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={`${c.label}-${i}`} className="flex items-center gap-2">
                {c.href && !isLast ? (
                  <Link
                    href={c.href}
                    className="hover:text-champagne transition-colors duration-300 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60 focus-visible:ring-offset-2 focus-visible:ring-offset-velvet"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-champagne">
                    {c.label}
                  </span>
                )}
                {!isLast && (
                  <span aria-hidden="true" className="text-alabaster/25">
                    {locale === "ar" ? "‹" : "›"}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
