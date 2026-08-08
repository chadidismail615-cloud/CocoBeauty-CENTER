import Link from "next/link";
import { BUSINESS } from "@/lib/business";

/**
 * Locale-agnostic on purpose: not-found renders for unmatched segments where the
 * `locale` param may itself be the invalid part, so we cannot trust it to pick a
 * dictionary. French is the default locale and the primary audience.
 */
export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70dvh] max-w-[1320px] flex-col justify-center px-6 py-32 md:px-10"
    >
      <div className="mb-5 flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-10 bg-bronze" />
        <span className="meta text-bronze-text">Erreur 404</span>
      </div>
      <h1
        className="font-serif italic leading-[0.95] tracking-editorial text-espresso text-balance"
        style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
      >
        Cette page n&apos;existe pas
      </h1>
      <p className="mt-6 max-w-[48ch] leading-relaxed text-espresso-muted text-pretty">
        Le lien est peut-être ancien ou mal recopié. Retrouvez nos soins, nos tarifs
        et nos disponibilités depuis la carte.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/fr/soins"
          className="rounded-full bg-cherry px-7 py-4 meta text-linen transition-colors duration-500 hover:bg-cherry-hover focus-ring"
        >
          Voir tous les soins
        </Link>
        <Link
          href="/fr"
          className="rounded-full border border-bronze/40 px-7 py-4 meta text-espresso transition-colors duration-500 hover:border-bronze focus-ring"
        >
          Retour à l&apos;accueil
        </Link>
        <a
          href={`tel:${BUSINESS.phone}`}
          dir="ltr"
          className="inline-flex items-center px-2 py-4 meta text-espresso-muted transition-colors hover:text-cherry focus-ring"
        >
          {BUSINESS.phoneDisplay}
        </a>
      </div>
    </main>
  );
}
