import { LOCALES, type Locale } from "@/lib/business";
import HeaderNavbar from "@/components/HeaderNavbar";
import HeroSection from "@/components/HeroSection";
import ServiceList from "@/components/ServiceList";
import BeforeAfterReveal from "@/components/BeforeAfterReveal";
import TeamSection from "@/components/TeamSection";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!LOCALES.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  return (
    <>
      <HeaderNavbar locale={locale} />
      <main id="main-content">
        <HeroSection locale={locale} />
        <ServiceList locale={locale} />
        <BeforeAfterReveal locale={locale} />
        <TeamSection locale={locale} />
        <ReviewsMarquee locale={locale} />
        <ContactMap locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
