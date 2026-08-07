"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Locale } from "@/lib/business";
import { BUSINESS } from "@/lib/business";

const SLOTS = ["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"];

function nextDays(n: number) {
  const days = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

export default function BookingCalendar({ locale }: { locale: Locale }) {
  const [dateIdx, setDateIdx] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [days, setDays] = useState<Date[]>([]);
  useEffect(() => { setDays(nextDays(7)); }, []);
  if (days.length === 0) return <div className="rounded-3xl glass p-8 h-[280px]" />;

  const submit = async () => {
    if (!slot) return;
    setLoading(true);
    const date = days[dateIdx].toISOString().slice(0, 10);
    const res = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date, slot, locale }),
    });
    if (res.ok) {
      setConfirmed(true);
      try {
        const confetti = (await import("canvas-confetti")).default;
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.7 },
          colors: ["#E3C79E", "#F1DFBE", "#C9A977", "#FDFBF7"],
        });
      } catch {}
    }
    setLoading(false);
  };

  const fmt = (d: Date) =>
    d.toLocaleDateString(locale === "ar" ? "ar-MA" : locale === "fr" ? "fr-MA" : "en-MA", {
      weekday: "short", day: "numeric", month: "short",
    });

  return (
    <div className="rounded-3xl glass p-6 md:p-8">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-serif italic text-alabaster text-2xl">Réserver</h3>
        <span className="text-[10px] tracking-whisper uppercase text-champagne">
          {BUSINESS.priceRange}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {confirmed ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-10"
          >
            <div className="font-serif italic champagne-text text-3xl mb-3">Merci ✦</div>
            <p className="text-alabaster/70 text-sm">
              {days[dateIdx].toLocaleDateString(locale === "ar" ? "ar-MA" : "fr-MA")} · {slot}
            </p>
            <p className="mt-3 text-alabaster/50 text-xs tracking-whisper uppercase">
              Le concierge vous appellera pour finaliser
            </p>
          </motion.div>
        ) : (
          <motion.div key="form" exit={{ opacity: 0 }}>
            <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
              {days.map((d, i) => (
                <button
                  key={i}
                  onClick={() => setDateIdx(i)}
                  className={`shrink-0 rounded-2xl px-4 py-3 text-xs tracking-whisper uppercase transition-colors ${
                    dateIdx === i ? "bg-champagne text-velvet" : "bg-alabaster/5 text-alabaster/70 hover:bg-alabaster/10"
                  }`}
                >
                  {fmt(d)}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-5">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setSlot(s)}
                  className={`rounded-xl py-3 text-sm font-medium transition-colors ${
                    slot === s
                      ? "bg-alabaster text-velvet"
                      : "bg-alabaster/5 text-alabaster/70 hover:bg-alabaster/10"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button
              onClick={submit}
              disabled={!slot || loading}
              className="mt-6 w-full rounded-full bg-alabaster disabled:opacity-40 disabled:cursor-not-allowed text-velvet py-4 text-xs uppercase tracking-whisper hover:bg-champagne transition-colors duration-500"
            >
              {loading ? "..." : "Confirmer le créneau"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
