"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { getDict } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/business";
import { BUSINESS } from "@/lib/business";

type Msg = { from: "bot" | "user"; text: string };

export default function ConciergeWidget({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<{ service?: string; timing?: string; occasion?: string }>({});
  const [messages, setMessages] = useState<Msg[]>([{ from: "bot", text: d.concierge.welcome + "\n\n" + d.concierge.q1 }]);
  const [typing, setTyping] = useState(false);

  const options = step === 0 ? d.concierge.services : step === 1 ? d.concierge.timing : d.concierge.occasions;
  const prompts = [d.concierge.q1, d.concierge.q2, d.concierge.q3];

  const pick = async (choice: string) => {
    const nextStep = step + 1;
    const nextPicks =
      step === 0 ? { ...picks, service: choice } : step === 1 ? { ...picks, timing: choice } : { ...picks, occasion: choice };
    setPicks(nextPicks);
    setMessages((m) => [...m, { from: "user", text: choice }]);
    setTyping(true);

    try {
      const res = await fetch("/api/concierge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ step: nextStep, picks: nextPicks, locale }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { from: "bot", text: data.reply }]);
    } catch {
      setMessages((m) => [...m, { from: "bot", text: prompts[nextStep] ?? "" }]);
    } finally {
      setTyping(false);
      setStep(nextStep);
    }
  };

  const waLink = () => {
    const summary =
      locale === "ar"
        ? `مرحبًا كوكو ✦\nالخدمة: ${picks.service}\nالتوقيت: ${picks.timing}\nالمناسبة: ${picks.occasion}`
        : locale === "en"
        ? `Hello Coco ✦\nService: ${picks.service}\nTiming: ${picks.timing}\nOccasion: ${picks.occasion}`
        : `Bonjour Coco ✦\nService : ${picks.service}\nQuand : ${picks.timing}\nOccasion : ${picks.occasion}`;
    return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(summary)}`;
  };

  return (
    <>
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.6, type: "spring", stiffness: 150, damping: 14 }}
        onClick={() => setOpen((o) => !o)}
        className="fixed z-50 bottom-6 right-6 md:bottom-8 md:right-8 rounded-full champagne-gradient text-velvet w-16 h-16 shadow-2xl flex items-center justify-center font-serif italic text-sm hover:scale-110 transition-transform duration-500"
        aria-label="Concierge"
      >
        ✦
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed z-50 bottom-28 right-4 md:right-8 w-[min(94vw,400px)] glass rounded-3xl overflow-hidden bg-velvet/85"
          >
            <div className="px-5 py-4 border-b border-alabaster/8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full champagne-gradient flex items-center justify-center text-velvet font-serif">C</div>
                <div>
                  <div className="text-alabaster text-sm font-medium">Coco {d.concierge.open}</div>
                  <div className="text-[10px] tracking-whisper uppercase text-champagne">En ligne</div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-alabaster/50 hover:text-alabaster">✕</button>
            </div>

            <div className="px-5 py-5 max-h-[340px] overflow-y-auto space-y-3">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`rounded-2xl px-4 py-3 text-sm max-w-[85%] whitespace-pre-wrap leading-relaxed ${
                    m.from === "user" ? "bg-champagne text-velvet" : "bg-alabaster/8 text-alabaster"
                  }`}>{m.text}</div>
                </div>
              ))}
              {typing && (
                <div className="text-[11px] tracking-whisper uppercase text-alabaster/40">{d.concierge.typing}</div>
              )}
            </div>

            <div className="px-5 pb-5">
              {step < 3 ? (
                <div className="grid grid-cols-2 gap-2">
                  {options.map((o) => (
                    <button
                      key={o}
                      onClick={() => pick(o)}
                      className="rounded-xl bg-alabaster/5 hover:bg-champagne hover:text-velvet text-alabaster text-xs py-3 px-2 transition-colors duration-300"
                    >{o}</button>
                  ))}
                </div>
              ) : (
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center rounded-full bg-alabaster text-velvet py-3 text-xs uppercase tracking-whisper hover:bg-champagne transition-colors duration-500"
                >
                  {d.concierge.sendWa}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
