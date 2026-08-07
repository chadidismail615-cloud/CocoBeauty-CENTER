"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BUSINESS, LOCALES, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";

type NavItem = { label: string; href: string };

export default function HeaderNavbar({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const items: NavItem[] = [
    { label: d.nav.treatments, href: `/${locale}/soins` },
    { label: d.nav.team, href: `/${locale}#team` },
    { label: d.nav.reviews, href: `/${locale}#reviews` },
    { label: d.nav.contact, href: `/${locale}#contact` },
  ];

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 90, damping: 20 }}
      className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,1240px)]"
    >
      <nav
        aria-label={locale === "ar" ? "التنقل الرئيسي" : "Navigation principale"}
        className={`flex items-center justify-between gap-6 rounded-full px-5 md:px-8 py-3 md:py-4 transition-shadow duration-700 glass-light ${
          scrolled ? "shadow-ambient" : "shadow-none"
        }`}
      >
        {/* Wordmark */}
        <Link
          href={`/${locale}`}
          className="flex items-baseline gap-2.5 shrink-0 focus-ring"
        >
          <span className="font-serif font-bold text-2xl md:text-[26px] text-espresso tracking-editorial leading-none">
            Coco
          </span>
          <span className="meta text-bronze hidden sm:inline">Beauty Bar</span>
        </Link>

        {/* Desktop links */}
        <ul
          className="hidden lg:flex items-center gap-9"
          onMouseLeave={() => setHovered(null)}
        >
          {items.map((item) => (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                onFocus={() => setHovered(item.href)}
                className="meta text-espresso-soft hover:text-espresso transition-colors duration-300 py-2 block focus-ring"
              >
                {item.label}
              </Link>
              <AnimatePresence>
                {hovered === item.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 inset-x-0 h-px bg-cherry"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-4">
          {/* Locale switch */}
          <div className="hidden sm:flex items-center gap-0.5">
            {LOCALES.map((l) => (
              <Link
                key={l}
                href={`/${l}`}
                aria-current={l === locale ? "true" : undefined}
                className={`meta px-2 py-1.5 rounded-full transition-colors duration-300 focus-ring ${
                  l === locale
                    ? "text-cherry bg-cherry/8"
                    : "text-espresso-muted hover:text-espresso"
                }`}
              >
                {l.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* Primary CTA */}
          <motion.a
            href={BUSINESS.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="hidden md:inline-flex items-center bg-cherry hover:bg-cherry-hover text-linen meta px-6 py-3.5 rounded-full transition-colors duration-500 focus-ring"
          >
            {d.nav.bookRitual}
          </motion.a>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="lg:hidden p-2 text-espresso focus-ring rounded-full"
          >
            {menuOpen ? (
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
            className="lg:hidden mt-3 rounded-4xl glass p-6"
          >
            <ul className="flex flex-col divide-y divide-espresso/8">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 font-serif italic text-2xl text-espresso focus-ring"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={BUSINESS.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block text-center bg-cherry text-linen meta px-6 py-4 rounded-full focus-ring"
            >
              {d.nav.bookRitual}
            </a>
            <div className="mt-4 flex justify-center gap-2">
              {LOCALES.map((l) => (
                <Link
                  key={l}
                  href={`/${l}`}
                  onClick={() => setMenuOpen(false)}
                  className={`meta px-3 py-2 rounded-full ${
                    l === locale ? "text-cherry bg-cherry/8" : "text-espresso-muted"
                  }`}
                >
                  {l.toUpperCase()}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
