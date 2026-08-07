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

export default function LocaleHome({ params }: { params: { locale: Locale } }) {
  if (!LOCALES.includes(params.locale)) notFound();
  return (
    <>
      <HeaderNavbar locale={params.locale} />
      <main id="main-content">
        <HeroSection locale={params.locale} />
        <ServiceList locale={params.locale} />
        <BeforeAfterReveal locale={params.locale} />
        <TeamSection locale={params.locale} />
        <ReviewsMarquee locale={params.locale} />
        <ContactMap locale={params.locale} />
      </main>
      <Footer locale={params.locale} />
    </>
  );
}
