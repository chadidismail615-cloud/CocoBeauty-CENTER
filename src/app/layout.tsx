import "./globals.css";
import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cocobeautybar.ma"),
  title: { default: "Coco Beauty Bar — Casablanca", template: "%s · Coco Beauty Bar" },
  description:
    "Manucure russe, soins visage éclat, lash lift. Salon premium face à la Clinique Badr — Gauthier/Maârif, Casablanca.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable}`}
    >
      <body className="bg-linen text-espresso font-sans antialiased overflow-x-hidden relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-cherry focus:text-linen focus:px-5 focus:py-3 focus:rounded-full focus:text-[11px] focus:uppercase focus:tracking-[0.2em]"
        >
          Aller au contenu
        </a>
        {/* Ambient linen wash — fixed so it never repaints during scroll. */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-linen-wash"
        />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
