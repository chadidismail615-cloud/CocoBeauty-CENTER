/**
 * Contact-form validation shared by the client and the API route.
 *
 * Deliberately hand-rolled rather than pulling in a schema library: the project
 * has no validation dependency and this is one small object. The important part
 * is that the SAME rules run on the server — client validation is a convenience,
 * never a control.
 */

export type ContactField = "name" | "phone" | "email" | "treatment" | "message";

export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  message: string;
  /** Honeypot — must stay empty. Real users never see this field. */
  website?: string;
};

export type ContactErrors = Partial<Record<ContactField, string>>;

export const CONTACT_LIMITS = {
  name: 80,
  phone: 30,
  email: 120,
  treatment: 60,
  message: 1200,
} as const;

/* Deliberately permissive: Moroccan numbers get written +212…, 0…, with spaces,
   dots or dashes. Rejecting valid formats costs real bookings, so we only insist
   on "enough digits to be a phone number". */
const DIGITS = /\d/g;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Messages = Record<"required" | "nameShort" | "phoneInvalid" | "emailInvalid" | "messageShort" | "tooLong", string>;

export const CONTACT_MESSAGES: Record<"fr" | "en" | "ar", Messages> = {
  fr: {
    required: "Ce champ est requis.",
    nameShort: "Indiquez au moins 2 caractères.",
    phoneInvalid: "Numéro invalide — au moins 8 chiffres.",
    emailInvalid: "Adresse e-mail invalide.",
    messageShort: "Décrivez votre demande en quelques mots.",
    tooLong: "Ce texte est trop long.",
  },
  en: {
    required: "This field is required.",
    nameShort: "Please enter at least 2 characters.",
    phoneInvalid: "Invalid number — at least 8 digits.",
    emailInvalid: "Invalid email address.",
    messageShort: "Tell us briefly what you need.",
    tooLong: "This text is too long.",
  },
  ar: {
    required: "هذا الحقل مطلوب.",
    nameShort: "أدخلي حرفين على الأقل.",
    phoneInvalid: "رقم غير صالح — 8 أرقام على الأقل.",
    emailInvalid: "بريد إلكتروني غير صالح.",
    messageShort: "صفي طلبك بكلمات قليلة.",
    tooLong: "النص طويل جدًا.",
  },
};

export function validateContact(
  input: Partial<ContactPayload>,
  locale: "fr" | "en" | "ar" = "fr"
): ContactErrors {
  const m = CONTACT_MESSAGES[locale] ?? CONTACT_MESSAGES.fr;
  const e: ContactErrors = {};

  const name = (input.name ?? "").trim();
  if (!name) e.name = m.required;
  else if (name.length < 2) e.name = m.nameShort;
  else if (name.length > CONTACT_LIMITS.name) e.name = m.tooLong;

  const phone = (input.phone ?? "").trim();
  if (!phone) e.phone = m.required;
  else if ((phone.match(DIGITS) ?? []).length < 8) e.phone = m.phoneInvalid;
  else if (phone.length > CONTACT_LIMITS.phone) e.phone = m.phoneInvalid;

  // Email is optional — phone is the real channel here. Validate only if given.
  const email = (input.email ?? "").trim();
  if (email && (!EMAIL.test(email) || email.length > CONTACT_LIMITS.email)) {
    e.email = m.emailInvalid;
  }

  const treatment = (input.treatment ?? "").trim();
  if (treatment.length > CONTACT_LIMITS.treatment) e.treatment = m.tooLong;

  const message = (input.message ?? "").trim();
  if (!message) e.message = m.required;
  else if (message.length < 5) e.message = m.messageShort;
  else if (message.length > CONTACT_LIMITS.message) e.message = m.tooLong;

  return e;
}

export const hasErrors = (e: ContactErrors) => Object.keys(e).length > 0;
