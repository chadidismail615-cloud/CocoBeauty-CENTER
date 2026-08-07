/**
 * Animated cream-silk backdrop.
 *
 * Deliberately CSS rather than a video file: a decorative autoplaying loop large
 * enough to look like real silk costs 1-3 MB and lands squarely on the LCP path.
 * This is ~0 bytes, cannot 404, animates on the compositor (transform/opacity
 * only), and degrades to a still wash under prefers-reduced-motion.
 *
 * Structure, back to front:
 *   1. base warm-cream wash
 *   2. three offset gradient "folds" drifting at different speeds and scales —
 *      overlapping at different rates is what reads as fabric rather than a blob
 *   3. rose-gold iridescent dust drifting upward
 *   4. fine grain to kill gradient banding
 *
 * Not a client component — there is no state or effect here, only CSS.
 */
export default function SilkBackdrop({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* 1. Base wash */}
      <div className="absolute inset-0 bg-[linear-gradient(155deg,#FFFDFA_0%,#F7F1E6_45%,#F0E7DA_100%)]" />

      {/* 2. Folds */}
      <div
        className="absolute -inset-1/4 animate-silk-a motion-reduce:animate-none will-change-transform"
        style={{
          background:
            "radial-gradient(60% 45% at 30% 35%, rgba(255,253,250,0.95) 0%, rgba(247,238,226,0.55) 42%, rgba(240,231,218,0) 72%)",
          filter: "blur(28px)",
        }}
      />
      <div
        className="absolute -inset-1/4 animate-silk-b motion-reduce:animate-none will-change-transform"
        style={{
          background:
            "radial-gradient(55% 50% at 62% 58%, rgba(232,214,196,0.75) 0%, rgba(226,206,188,0.30) 45%, rgba(226,206,188,0) 75%)",
          filter: "blur(34px)",
        }}
      />
      <div
        className="absolute -inset-1/4 animate-silk-c motion-reduce:animate-none will-change-transform"
        style={{
          background:
            "conic-gradient(from 210deg at 45% 50%, rgba(255,255,255,0.72) 0deg, rgba(214,178,150,0.20) 90deg, rgba(255,252,248,0.60) 190deg, rgba(197,160,89,0.14) 280deg, rgba(255,255,255,0.72) 360deg)",
          filter: "blur(46px)",
        }}
      />

      {/* Sheen: the specular highlight that makes it read as satin, not paper */}
      <div
        className="absolute inset-0 animate-silk-b motion-reduce:animate-none will-change-transform"
        style={{
          background:
            "linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.55) 47%, rgba(216,190,141,0.22) 53%, transparent 70%)",
          filter: "blur(12px)",
        }}
      />

      {/* 3. Rose-gold iridescent dust — two layers at different speeds for depth */}
      <div
        className="absolute inset-0 animate-shimmer-drift motion-reduce:animate-none will-change-transform"
        style={{
          backgroundImage: [
            "radial-gradient(1.5px 1.5px at 12% 82%, rgba(216,164,150,0.85), transparent 60%)",
            "radial-gradient(1px 1px at 28% 64%, rgba(226,190,150,0.75), transparent 60%)",
            "radial-gradient(2px 2px at 44% 88%, rgba(214,170,158,0.65), transparent 60%)",
            "radial-gradient(1px 1px at 58% 52%, rgba(232,200,168,0.80), transparent 60%)",
            "radial-gradient(1.5px 1.5px at 71% 76%, rgba(212,162,148,0.70), transparent 60%)",
            "radial-gradient(1px 1px at 86% 60%, rgba(230,196,160,0.75), transparent 60%)",
            "radial-gradient(1.5px 1.5px at 20% 40%, rgba(224,182,158,0.60), transparent 60%)",
            "radial-gradient(1px 1px at 66% 30%, rgba(236,206,176,0.55), transparent 60%)",
          ].join(","),
        }}
      />
      <div
        className="absolute inset-0 animate-shimmer-drift motion-reduce:animate-none will-change-transform"
        style={{
          animationDuration: "38s",
          animationDelay: "-13s",
          backgroundImage: [
            "radial-gradient(1px 1px at 34% 92%, rgba(240,214,190,0.70), transparent 60%)",
            "radial-gradient(1.5px 1.5px at 52% 70%, rgba(214,168,152,0.60), transparent 60%)",
            "radial-gradient(1px 1px at 78% 86%, rgba(232,198,166,0.65), transparent 60%)",
            "radial-gradient(1px 1px at 8% 56%, rgba(226,186,162,0.55), transparent 60%)",
            "radial-gradient(1.5px 1.5px at 92% 44%, rgba(238,208,180,0.50), transparent 60%)",
          ].join(","),
        }}
      />

      {/* 4. Grain — breaks gradient banding on wide flat areas */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='140' height='140' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
