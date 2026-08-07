"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "./business";

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export type OpenStatus =
  | { ready: false }
  | { ready: true; isOpen: boolean; opensAt: string; closesAt: string };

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
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  if (!now) return { ready: false };

  const day = now.getDay();
  const today = BUSINESS.hours[day];
  const tomorrow = BUSINESS.hours[(day + 1) % 7];
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const isOpen =
    !!today && nowMin >= toMinutes(today.open) && nowMin < toMinutes(today.close);

  return {
    ready: true,
    isOpen,
    opensAt: tomorrow.open,
    closesAt: today?.close ?? "",
  };
}
