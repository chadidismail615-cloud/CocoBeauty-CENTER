"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "./business";

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export type OpenStatus =
  | { ready: false }
  | { ready: true; isOpen: boolean; opensAt: string; closesAt: string; opensToday: boolean };

const DAY_INDEX: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

export function getCasablancaStatus(now: Date): Exclude<OpenStatus, { ready: false }> {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Casablanca",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  const day = DAY_INDEX[value("weekday")];
  const nowMin = Number(value("hour")) * 60 + Number(value("minute"));
  const today = BUSINESS.hours[day];
  const isOpen = nowMin >= toMinutes(today.open) && nowMin < toMinutes(today.close);

  if (isOpen) {
    return { ready: true, isOpen: true, opensAt: today.open, closesAt: today.close, opensToday: true };
  }
  if (nowMin < toMinutes(today.open)) {
    return { ready: true, isOpen: false, opensAt: today.open, closesAt: today.close, opensToday: true };
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const next = BUSINESS.hours[(day + offset) % 7];
    if (next) {
      return { ready: true, isOpen: false, opensAt: next.open, closesAt: next.close, opensToday: false };
    }
  }

  return { ready: true, isOpen: false, opensAt: "", closesAt: "", opensToday: false };
}

/**
 * Live open/closed state from BUSINESS.hours.
 *
 * Returns `ready: false` until after mount — the server has no idea what time it
 * is where the visitor is, so rendering a status during SSR would guarantee a
 * hydration mismatch. Callers render a neutral placeholder for that first frame.
 */
export function useOpenStatus(): OpenStatus {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const first = window.setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  if (!now) return { ready: false };

  return getCasablancaStatus(now);
}
