import { LOCALES, type Locale } from "@/lib/business";
import Navigation from "@/components/Navigation";
import Hero3D from "@/components/Hero3D";
import TreatmentTimeline from "@/components/TreatmentTimeline";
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
      <Navigation locale={params.locale} />
      <main id="main-content">
        <Hero3D locale={params.locale} />
        <TreatmentTimeline locale={params.locale} />
        <BeforeAfterReveal locale={params.locale} />
        <TeamSection locale={params.locale} />
        <ReviewsMarquee locale={params.locale} />
        <ContactMap locale={params.locale} />
      </main>
      <Footer locale={params.locale} />
    </>
  );
}
