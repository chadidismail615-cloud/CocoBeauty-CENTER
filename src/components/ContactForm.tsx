"use client";

import { useId, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, AlertCircle, Loader2 } from "lucide-react";
import { BUSINESS, type Locale } from "@/lib/business";
import { TREATMENTS } from "@/data/treatments";
import { getDict } from "@/i18n/dictionaries";
import {
  validateContact,
  hasErrors,
  CONTACT_LIMITS,
  type ContactErrors,
} from "@/lib/contactSchema";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY = { name: "", phone: "", email: "", treatment: "", message: "", website: "" };

export default function ContactForm({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const uid = useId();
  const [values, setValues] = useState({ ...EMPTY });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const firstErrorRef = useRef<string | null>(null);

  const set = (k: keyof typeof EMPTY) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    // Clear a field's error as soon as the user starts correcting it.
    setErrors((prev) => (prev[k as keyof ContactErrors] ? { ...prev, [k]: undefined } : prev));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const found = validateContact(values, locale);
    setErrors(found);
    if (hasErrors(found)) {
      // Move focus to the first invalid field — a screen-reader user otherwise
      // has no idea why nothing happened.
      const first = Object.keys(found)[0];
      firstErrorRef.current = first;
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerMessage(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        errors?: ContactErrors;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setStatus("success");
        setValues({ ...EMPTY });
        return;
      }
      if (res.status === 400 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setServerMessage(
        res.status === 429 ? d.form.rateLimited : data.message ?? d.form.errorBody
      );
      setStatus("error");
    } catch {
      setServerMessage(d.form.errorBody);
      setStatus("error");
    }
  }

  /* ---------- Success state ---------- */
  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        className="rounded-4xl glass p-8 md:p-10 text-center"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-cherry text-linen">
          <Check size={20} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-serif text-2xl italic text-espresso">
          {d.form.successTitle}
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-espresso-muted">
          {d.form.successBody}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={BUSINESS.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-cherry px-6 py-3 meta text-linen transition-colors hover:bg-cherry-hover focus-ring"
          >
            {d.contact.whatsapp}
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="rounded-full border border-bronze/40 px-6 py-3 meta text-espresso transition-colors hover:border-bronze focus-ring"
          >
            {d.form.another}
          </button>
        </div>
      </motion.div>
    );
  }

  const fieldClass = (invalid?: string) =>
    `w-full rounded-2xl border bg-linen-card/70 px-4 py-3 text-sm text-espresso placeholder:text-espresso-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-cherry/40 ${
      invalid ? "border-cherry/70" : "border-bronze/30 focus:border-cherry/50"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-4xl glass p-6 md:p-9">
      {/* Honeypot — off-screen, not display:none, so bots still fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={`${uid}-website`}>Website</label>
        <input
          id={`${uid}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={set("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field
          id={`${uid}-name`}
          label={d.form.name}
          required
          requiredLabel={d.form.required}
          error={errors.name}
        >
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name}
            value={values.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            className={fieldClass(errors.name)}
          />
        </Field>

        <Field
          id={`${uid}-phone`}
          label={d.form.phone}
          required
          requiredLabel={d.form.required}
          error={errors.phone}
        >
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            maxLength={CONTACT_LIMITS.phone}
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
            className={fieldClass(errors.phone)}
          />
        </Field>

        <Field
          id={`${uid}-email`}
          label={d.form.email}
          hint={d.form.emailOptional}
          error={errors.email}
        >
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            maxLength={CONTACT_LIMITS.email}
            value={values.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={fieldClass(errors.email)}
          />
        </Field>

        <Field id={`${uid}-treatment`} label={d.form.treatment} error={errors.treatment}>
          <select
            id={`${uid}-treatment`}
            name="treatment"
            value={values.treatment}
            onChange={set("treatment")}
            className={fieldClass(errors.treatment)}
          >
            <option value="">{d.form.treatmentNone}</option>
            {TREATMENTS.map((t) => (
              <option key={t.id} value={t.name[locale]}>
                {t.name[locale]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field
          id={`${uid}-message`}
          label={d.form.message}
          required
          requiredLabel={d.form.required}
          error={errors.message}
        >
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={5}
            maxLength={CONTACT_LIMITS.message}
            placeholder={d.form.messagePlaceholder}
            value={values.message}
            onChange={set("message")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? `${uid}-message-err` : undefined}
            className={`${fieldClass(errors.message)} resize-y min-h-[7rem]`}
          />
        </Field>
      </div>

      {/* Transport-level error */}
      <AnimatePresence>
        {status === "error" && serverMessage && (
          <motion.div
            key="err"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mt-5 overflow-hidden"
          >
            <div className="flex gap-3 rounded-2xl border border-cherry/30 bg-cherry/5 px-4 py-3">
              <AlertCircle
                size={16}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0 text-cherry"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-cherry">{d.form.errorTitle}</p>
                <p className="mt-1 text-sm text-espresso-soft">{serverMessage}</p>
                <div className="mt-2 flex flex-wrap gap-4">
                  <a
                    href={BUSINESS.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="meta text-cherry underline underline-offset-4"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`tel:${BUSINESS.phone}`}
                    className="meta text-cherry underline underline-offset-4"
                    dir="ltr"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-cherry px-8 py-4 meta text-linen transition-colors duration-500 hover:bg-cherry-hover disabled:cursor-not-allowed disabled:opacity-60 focus-ring active:scale-[0.99] sm:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={15} strokeWidth={1.5} className="animate-spin" aria-hidden="true" />
            {d.form.sending}
          </>
        ) : (
          <>
            <Send size={15} strokeWidth={1.5} aria-hidden="true" />
            {d.form.submit}
          </>
        )}
      </button>
    </form>
  );
}

/* ---------- Field shell: label above, error below, per the form pattern ---------- */
function Field({
  id,
  label,
  hint,
  required,
  requiredLabel,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  requiredLabel?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="meta text-espresso-soft">
        {label}
        {required ? (
          <span className="ms-1.5 text-cherry" aria-hidden="true">
            *
          </span>
        ) : null}
        {required && requiredLabel ? <span className="sr-only"> ({requiredLabel})</span> : null}
        {hint ? (
          <span className="ms-2 normal-case tracking-normal text-espresso-muted/70">
            ({hint})
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="text-[12px] text-cherry">
          {error}
        </p>
      ) : null}
    </div>
  );
}
