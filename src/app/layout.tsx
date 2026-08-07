import "./globals.css";
import type { Metadata } from "next";
import BackgroundCanvas from "@/components/BackgroundCanvas";

export const metadata: Metadata = {
  metadataBase: new URL("https://cocobeautybar.ma"),
  title: { default: "Coco Beauty Bar — Casablanca", template: "%s · Coco Beauty Bar" },
  description:
    "Manucure russe, soins visage éclat, lash lift. Salon premium face à la Clinique Badr — Gauthier/Maârif, Casablanca.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="bg-velvet text-alabaster overflow-x-hidden relative">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-alabaster focus:text-velvet focus:px-5 focus:py-3 focus:rounded-full focus:text-[12px] focus:uppercase focus:tracking-whisper"
        >
          Aller au contenu
        </a>
        <BackgroundCanvas />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
