import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, BUSINESS, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import HeaderNavbar from "@/components/HeaderNavbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const paramsValue = await params;
  const title =
    paramsValue.locale === "ar"
      ? "سياسة الخصوصية"
      : paramsValue.locale === "en"
      ? "Privacy Policy"
      : "Politique de confidentialité";
  return {
    title,
    description:
      paramsValue.locale === "ar"
        ? `كيف يتعامل ${BUSINESS.name} مع البيانات الشخصية المرسلة عبر هذا الموقع.`
        : paramsValue.locale === "en"
        ? `How ${BUSINESS.name} handles the personal data you send through this site.`
        : `Comment ${BUSINESS.name} traite les données personnelles transmises via ce site.`,
    alternates: {
      canonical: `/${paramsValue.locale}/confidentialite`,
      languages: {
        fr: "/fr/confidentialite",
        en: "/en/confidentialite",
        ar: "/ar/confidentialite",
        "x-default": "/fr/confidentialite",
      },
    },
    // Utility page — useful to visitors, not a search target.
    robots: { index: false, follow: true },
  };
}

/**
 * Plain-language privacy notice covering what the site actually does today:
 * the contact form, the Sara assistant, and the embedded Google map.
 *
 * ⚠️ Written to be accurate to the implementation, NOT reviewed by a lawyer.
 * Morocco's Law 09-08 requires CNDP declaration for personal-data processing —
 * confirm the salon's registration before launch. See LAUNCH_CHECKLIST.md.
 */
export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  if (!LOCALES.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const d = getDict(locale);
  const isEn = locale === "en";
  const isAr = locale === "ar";

  const t = {
    title: isAr ? "سياسة الخصوصية" : isEn ? "Privacy Policy" : "Politique de confidentialité",
    updated: isAr ? "آخر تحديث" : isEn ? "Last updated" : "Dernière mise à jour",
    sections: isAr
      ? [
          ["ما الذي نجمعه", "عند إرسال نموذج الاتصال نتلقى الاسم ورقم الهاتف والبريد الإلكتروني (اختياري) والعلاج المطلوب ونص رسالتك. لا نستخدم أي متتبعات إعلانية ولا نضع ملفات تعريف ارتباط تحليلية."],
          ["لماذا نستخدمه", "للرد على طلبك وتنظيم موعدك فقط. لا نبيع بياناتك ولا نشاركها مع أطراف إعلانية."],
          ["مقدمو الخدمة", "يُستخدم Resend لإرسال نموذج الاتصال وAnthropic لتوليد ردود سارة. لا نبيع البيانات ولا نستخدمها للإعلانات."],
          ["مدة الاحتفاظ", "تُحفظ الرسائل فقط للمدة اللازمة للرد ومتابعة الموعد، ثم تُحذف وفق إجراءات الصالون الداخلية."],
          ["مساعدة سارة", "تُرسل المحادثات إلى Anthropic لتوليد الرد. لا ترسلي معلومات طبية أو مالية حساسة عبر المحادثة."],
          ["خريطة جوجل", "لا تُحمّل الخريطة من خوادم Google إلا بعد اختيارك عرضها. وقد تسجّل Google عنوان IP وفق سياستها."],
          ["حقوقك", `يمكنك طلب الاطلاع على بياناتك أو تصحيحها أو حذفها عبر ${BUSINESS.email} أو الهاتف ${BUSINESS.phoneDisplay}.`],
        ]
      : isEn
      ? [
          ["What we collect", "When you send the contact form we receive your name, phone number, email (optional), the treatment you selected and your message. We use no advertising trackers and set no analytics cookies."],
          ["Why we use it", "Only to answer your enquiry and arrange your appointment. We do not sell your data or share it with advertisers."],
          ["Service providers", "Resend delivers contact-form emails and Anthropic generates Sara's replies. We do not sell this data or use it for advertising."],
          ["Retention", "Messages are kept only as long as needed to answer and follow up on the appointment, then deleted under the salon's internal procedure."],
          ["The Sara assistant", "Conversations are sent to Anthropic to generate a reply. Please do not send sensitive medical or financial details through the chat."],
          ["Google Maps", "Google Maps loads only after you choose to view it. Google may then record your IP address under its own policy."],
          ["Your rights", `You can ask to see, correct or delete your data at ${BUSINESS.email} or by phone on ${BUSINESS.phoneDisplay}.`],
        ]
      : [
          ["Ce que nous collectons", "Lorsque vous envoyez le formulaire de contact, nous recevons votre nom, votre téléphone, votre e-mail (facultatif), le soin sélectionné et votre message. Nous n'utilisons aucun traceur publicitaire et ne déposons aucun cookie analytique."],
          ["Pourquoi nous l'utilisons", "Uniquement pour répondre à votre demande et organiser votre rendez-vous. Nous ne vendons pas vos données et ne les partageons pas avec des annonceurs."],
          ["Sous-traitants", "Resend achemine les e-mails du formulaire et Anthropic génère les réponses de Sara. Ces données ne sont ni vendues ni utilisées à des fins publicitaires."],
          ["Durée de conservation", "Les messages sont conservés uniquement le temps nécessaire pour répondre et assurer le suivi du rendez-vous, puis supprimés selon la procédure interne du salon."],
          ["L'assistante Sara", "Les conversations sont transmises à Anthropic pour générer la réponse. N'envoyez pas d'informations médicales ou financières sensibles via le chat."],
          ["Google Maps", "Google Maps ne se charge qu'après votre choix de l'afficher. Google peut alors enregistrer votre adresse IP selon sa propre politique."],
          ["Vos droits", `Vous pouvez demander l'accès, la rectification ou la suppression de vos données à ${BUSINESS.email} ou par téléphone au ${BUSINESS.phoneDisplay}.`],
        ],
  };

  return (
    <>
      <HeaderNavbar locale={locale} />
      <main id="main-content" className="pb-24 pt-32 md:pt-44">
        <div className="mx-auto max-w-[1320px] px-6 md:px-10">
          <Breadcrumbs
            locale={locale}
            crumbs={[
              { label: d.soins.breadcrumbHome, href: `/${locale}` },
              { label: t.title },
            ]}
          />
          <article className="mt-10 max-w-[68ch] md:mt-14">
            <h1
              className="font-serif italic leading-[0.95] tracking-editorial text-espresso text-balance"
              style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
            >
              {t.title}
            </h1>
            <p className="meta mt-6 text-espresso-muted">
              {t.updated} : 2026-08-09
            </p>

            <div className="mt-12 space-y-10">
              {t.sections.map(([heading, bodyText]) => (
                <section key={heading}>
                  <h2 className="font-serif text-2xl italic text-espresso">{heading}</h2>
                  <p className="mt-3 leading-relaxed text-espresso-soft text-pretty">
                    {bodyText}
                  </p>
                </section>
              ))}
            </div>
          </article>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
