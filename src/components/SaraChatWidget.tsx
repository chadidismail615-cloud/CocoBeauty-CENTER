"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";
import { BUSINESS, type Locale } from "@/lib/business";
import { getDict } from "@/i18n/dictionaries";
import { onSaraOpen } from "@/lib/saraBus";

type Msg = { role: "user" | "assistant"; content: string };

export default function SaraChatWidget({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const isRtl = d.dir === "rtl";

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeDialog = useCallback(() => {
    setOpen(false);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  // Allow other components (the hero link) to open the widget.
  useEffect(() => onSaraOpen(() => setOpen(true)), []);

  // Focus the field and close on Escape while open.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
      if (e.key === "Tab" && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, closeDialog]);

  // Keep the transcript pinned to the newest message.
  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || pending) return;

      const next: Msg[] = [...messages, { role: "user", content: trimmed }];
      setMessages(next);
      setInput("");
      setPending(true);
      setError(false);

      try {
        const res = await fetch("/api/sara", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: next, locale }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as { reply?: string };
        setMessages((m) => [
          ...m,
          { role: "assistant", content: data.reply ?? d.sara.error },
        ]);
      } catch {
        setError(true);
      } finally {
        setPending(false);
      }
    },
    [messages, pending, locale, d.sara.error]
  );

  return (
    <>
      {/* ---------- Floating trigger ---------- */}
      <motion.button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, type: "spring", stiffness: 120, damping: 18 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        aria-label={d.sara.trigger}
        className={`fixed bottom-6 z-50 max-w-[calc(100vw-3rem)] ${
          isRtl ? "left-6" : "right-6"
        } ${open ? "pointer-events-none opacity-0" : "opacity-100"} transition-opacity duration-300 focus-ring rounded-full`}
      >
        <span className="relative inline-flex items-center gap-2.5 rounded-full glass px-5 py-3.5">
          {/* Pulsating cherry→bronze halo */}
          <span
            aria-hidden="true"
            className="absolute -inset-px rounded-full bg-cherry-bronze opacity-50 blur-[6px] animate-halo motion-reduce:animate-none"
          />
          <span className="relative inline-flex items-center gap-2.5">
            <Sparkles size={15} strokeWidth={1.5} className="text-cherry" aria-hidden="true" />
            {/* Label collapses to the name alone on narrow screens so the pill
                can never run past the viewport edge. */}
            <span className="meta text-espresso whitespace-nowrap">
              <span className="hidden sm:inline">{d.sara.trigger}</span>
              <span className="sm:hidden">{d.sara.title}</span>
            </span>
          </span>
        </span>
      </motion.button>

      {/* ---------- Chat panel ---------- */}
      {/* AnimatePresence must receive KEYED direct children. An unkeyed fragment
          cannot be reconciled on exit, which leaves the panel mounted forever. */}
      <AnimatePresence>
        {open && (
          <Fragment key="sara-panel">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeDialog}
              className="fixed inset-0 z-50 bg-espresso/20 backdrop-blur-[2px] sm:bg-transparent sm:backdrop-blur-0"
              aria-hidden="true"
            />
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${d.sara.title} — ${d.sara.role}`}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 180, damping: 24 }}
              dir={d.dir}
              className={`fixed z-50 flex flex-col overflow-hidden rounded-4xl glass
                inset-x-4 bottom-4 top-24
                sm:inset-x-auto sm:top-auto sm:bottom-6 sm:h-[min(560px,80vh)] sm:w-[min(400px,calc(100vw-3rem))]
                ${isRtl ? "sm:left-6" : "sm:right-6"}`}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-6 py-5 border-b border-bronze/20">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cherry-bronze">
                  <Sparkles size={16} strokeWidth={1.5} className="text-linen" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-serif italic text-xl text-espresso leading-none">
                    {d.sara.title}
                  </div>
                  <div className="meta text-bronze-text mt-1.5">{d.sara.role}</div>
                </div>
                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label={d.sara.close}
                  className="ms-auto p-2 -me-2 text-espresso-muted hover:text-espresso transition-colors focus-ring rounded-full"
                >
                  <X size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              {/* Transcript */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto px-6 py-5 space-y-4"
                aria-live="polite"
                aria-atomic="false"
              >
                <p className="text-sm text-espresso-soft leading-relaxed">
                  {d.sara.intro}
                </p>

                {/* Empty state: suggested openers */}
                {messages.length === 0 && (
                  <ul className="space-y-2 pt-2">
                    {d.sara.suggestions.map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onClick={() => send(s)}
                          className="w-full text-start rounded-2xl border border-bronze/25 bg-linen-card/60 px-4 py-3 text-sm text-espresso-soft hover:border-bronze/50 hover:bg-linen-card transition-all duration-300 focus-ring"
                        >
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={m.role === "user" ? "flex justify-end" : "flex justify-start"}
                  >
                    <p
                      className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-relaxed ${
                        m.role === "user"
                          ? "bg-cherry text-linen"
                          : "bg-linen-card/80 text-espresso-soft border border-bronze/20"
                      }`}
                    >
                      {m.content}
                    </p>
                  </div>
                ))}

                {pending && (
                  <div className="flex justify-start">
                    <p className="rounded-3xl border border-bronze/20 bg-linen-card/80 px-4 py-3 text-sm text-espresso-muted italic">
                      {d.sara.thinking}
                    </p>
                  </div>
                )}

                {error && (
                  <div role="alert" className="rounded-2xl border border-cherry/30 bg-cherry/5 px-4 py-3">
                    <p className="text-sm text-cherry">{d.sara.error}</p>
                    <a
                      href={BUSINESS.socials.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block meta text-cherry underline underline-offset-4"
                    >
                      {d.sara.toWhatsapp}
                    </a>
                  </div>
                )}
              </div>

              {/* Composer */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="border-t border-bronze/20 px-4 py-4"
              >
                <div className="flex items-center gap-2">
                  <label htmlFor="sara-input" className="sr-only">
                    {d.sara.placeholder}
                  </label>
                  <input
                    id="sara-input"
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={d.sara.placeholder}
                    autoComplete="off"
                    maxLength={800}
                    disabled={pending}
                    className="flex-1 min-w-0 rounded-full border border-bronze/25 bg-linen-card/70 px-5 py-3 text-sm text-espresso placeholder:text-espresso-muted/70 focus:border-cherry/50 focus:outline-none transition-colors disabled:opacity-60"
                  />
                  <button
                    type="submit"
                    disabled={pending || !input.trim()}
                    aria-label={d.sara.send}
                    className="shrink-0 grid place-items-center h-11 w-11 rounded-full bg-cherry text-linen hover:bg-cherry-hover disabled:opacity-35 disabled:cursor-not-allowed transition-colors duration-300 focus-ring active:scale-95"
                  >
                    <Send
                      size={16}
                      strokeWidth={1.5}
                      aria-hidden="true"
                      className={isRtl ? "rotate-180" : undefined}
                    />
                  </button>
                </div>
                <p className="mt-3 text-[10px] leading-snug text-espresso-muted/80 text-center">
                  {d.sara.disclaimer}
                </p>
              </form>
            </motion.div>
          </Fragment>
        )}
      </AnimatePresence>
    </>
  );
}
