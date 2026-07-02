"use client";

import { useMemo } from "react";

type Cluster = {
  left: string;
  top: string;
  cols: number;
  rows: number;
  opacity: number;
  depth: number;
  delay: number;
  tint: "blue" | "violet" | "neutral";
};

/**
 * Atmospheric pixel clusters â€” CSS-only motion for 60fps.
 */
export default function PixelClusters() {
  const clusters = useMemo<Cluster[]>(
    () => [
      { left: "6%", top: "8%", cols: 3, rows: 2, opacity: 0.14, depth: 1, delay: 0, tint: "blue" },
      { left: "88%", top: "14%", cols: 2, rows: 2, opacity: 0.11, depth: 2, delay: 1.2, tint: "violet" },
      { left: "72%", top: "38%", cols: 3, rows: 3, opacity: 0.09, depth: 3, delay: 0.6, tint: "neutral" },
      { left: "4%", top: "52%", cols: 2, rows: 3, opacity: 0.12, depth: 2, delay: 2.1, tint: "blue" },
      { left: "92%", top: "62%", cols: 3, rows: 2, opacity: 0.1, depth: 1, delay: 1.8, tint: "violet" },
      { left: "18%", top: "78%", cols: 3, rows: 2, opacity: 0.13, depth: 3, delay: 0.9, tint: "blue" },
      { left: "58%", top: "88%", cols: 2, rows: 2, opacity: 0.08, depth: 2, delay: 2.4, tint: "neutral" },
    ],
    []
  );

  return (
    <div aria-hidden className="pixel-clusters pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      {clusters.map((c, i) => (
        <div
          key={i}
          className="pixel-cluster"
          style={
            {
              left: c.left,
              top: c.top,
              width: `calc(var(--grid-cell) * ${c.cols})`,
              height: `calc(var(--grid-cell) * ${c.rows})`,
              "--cluster-opacity": c.opacity,
              "--cluster-delay": `${c.delay}s`,
              zIndex: c.depth,
            } as React.CSSProperties
          }
        >
          <div className={`pixel-cluster-glow pixel-cluster-glow--${c.tint}`} />
          <div
            className="pixel-cluster-grid"
            style={{
              gridTemplateColumns: `repeat(${c.cols}, var(--grid-cell))`,
              gridTemplateRows: `repeat(${c.rows}, var(--grid-cell))`,
            }}
          >
            {Array.from({ length: c.cols * c.rows }).map((_, u) => {
              const sparse = (u * 5 + i * 3) % 7 !== 0;
              if (!sparse) return null;
              return (
                <div
                  key={u}
                  className={`pixel-cluster-cell pixel-cluster-cell--${c.tint}`}
                  style={{ opacity: c.opacity * (0.5 + (u % 3) * 0.2) }}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

