"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const RibbonScene = dynamic(() => import("./RibbonScene"), { ssr: false });

export default function BackgroundCanvas() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wideEnough = window.matchMedia("(min-width: 900px)").matches;
    const hasGpu = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch { return false; }
    })();
    if (!motionOk || !wideEnough || !hasGpu) return;
    // mount only after first paint to keep LCP fast
    const id = window.requestIdleCallback?.(() => setEnabled(true), { timeout: 600 })
      ?? window.setTimeout(() => setEnabled(true), 500);
    return () => {
      if (typeof id === "number") window.clearTimeout(id);
      else window.cancelIdleCallback?.(id as unknown as number);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        background:
          "radial-gradient(at 20% 0%, rgba(217,184,134,0.28) 0px, transparent 55%), radial-gradient(at 80% 100%, rgba(184,138,78,0.22) 0px, transparent 55%), linear-gradient(180deg, #FFFDF8 0%, #FAF5EC 60%, #F4ECDA 100%)",
      }}
    >
      {enabled && (
        <div className="absolute inset-0 opacity-[0.32] mix-blend-multiply">
          <RibbonScene />
        </div>
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,253,248,0.0) 0%, rgba(255,253,248,0.55) 55%, rgba(250,245,236,0.78) 100%)",
        }}
      />
    </div>
  );
}
