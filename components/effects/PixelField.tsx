"use client";

import { useMemo, type CSSProperties } from "react";

/**
 * Hero pixel composition — layered clusters with ambient motion.
 * Uses CSS keyframes (GPU-friendly) instead of per-cell Framer Motion.
 */
export default function PixelField({
  cols = 9,
  rows = 6,
  size = 72,
}: {
  cols?: number;
  rows?: number;
  size?: number;
}) {
  const cells = useMemo(() => {
    const out: { i: number; j: number; on: boolean; tint: number; layer: number }[] = [];
    let s = 11;
    const r = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const v = r();
        const dx = Math.abs(i - cols / 2) / cols;
        const dy = Math.abs(j - rows / 2) / rows;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const on = v > 0.42 + dist * 0.55;
        const layer = dist < 0.35 ? 2 : dist < 0.55 ? 1 : 0;
        out.push({ i, j, on, tint: v, layer });
      }
    }
    return out;
  }, [cols, rows]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{ width: cols * size, height: rows * size }}
    >
      <div
        className="ambient-pixel-field-glow absolute inset-[-12%] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(79,124,255,0.14), rgba(131,111,255,0.06) 45%, transparent 70%)",
        }}
      />
      {cells.map((c, k) => {
        if (!c.on) return null;
        const left = c.i * size;
        const top = c.j * size;
        const baseOpacity = 0.12 + c.tint * 0.28 + c.layer * 0.04;
        const dur = 5 + (c.i + c.j) * 0.15;
        const delay = (c.i + c.j) * 0.04 + 1.6;
        return (
          <span
            key={k}
            className="pixel-field-cell absolute will-change-[opacity]"
            style={{
              left,
              top,
              width: size - 2,
              height: size - 2,
              zIndex: c.layer,
              "--pf-o": String(baseOpacity),
              "--pf-dur": `${dur}s`,
              "--pf-delay": `${delay}s`,
              background:
                c.tint > 0.86
                  ? "rgba(79,124,255,0.28)"
                  : c.tint > 0.7
                    ? "rgba(131,111,255,0.18)"
                    : "rgba(15,18,33,0.1)",
              boxShadow:
                c.tint > 0.9
                  ? "0 0 28px rgba(79,124,255,0.35)"
                  : c.layer > 1
                    ? "0 0 16px rgba(131,111,255,0.12)"
                    : undefined,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
