"use client";

import { useEffect, useRef } from "react";
import {
  CURSOR_LERP,
  getGridCellSize,
  HOVER_RADIUS_CELLS,
} from "@/lib/pixel-config";

/**
 * Tensor26-style pixel hover — canvas + rAF only, zero React state on mousemove.
 */
export default function PixelHoverEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (matchMedia("(hover: none)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
    if (!ctx) return;

    let cell = getGridCellSize();
    let w = 0;
    let h = 0;
    let dpr = 1;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let smoothX = targetX;
    let smoothY = targetY;
    let active = false;
    let fade = 0;
    let raf = 0;
    let lastCssX = -99999;
    let lastCssY = -99999;

    const docEl = document.documentElement;

    const resize = () => {
      cell = getGridCellSize();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scheduleFrame();
    };

    const scheduleFrame = () => {
      if (raf) return;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      active = true;
      scheduleFrame();
    };

    const onLeave = () => {
      active = false;
      scheduleFrame();
    };

    const drawCell = (
      cx: number,
      cy: number,
      alpha: number,
      tint: "blue" | "violet" | "neutral"
    ) => {
      if (alpha < 0.004) return;
      const pad = 1;
      const size = cell - pad * 2;
      if (tint === "blue") {
        ctx.fillStyle = `rgba(79,124,255,${alpha})`;
      } else if (tint === "violet") {
        ctx.fillStyle = `rgba(131,111,255,${alpha * 0.85})`;
      } else {
        ctx.fillStyle = `rgba(17,17,17,${alpha * 0.35})`;
      }
      ctx.fillRect(cx + pad, cy + pad, size, size);
    };

    const tick = () => {
      raf = 0;

      smoothX += (targetX - smoothX) * CURSOR_LERP;
      smoothY += (targetY - smoothY) * CURSOR_LERP;

      fade += active ? (1 - fade) * 0.12 : (0 - fade) * 0.06;
      if (fade < 0.002) fade = 0;

      const drift = Math.hypot(targetX - smoothX, targetY - smoothY);
      const stillAnimating = active || fade > 0.004 || drift > 0.4;

      ctx.clearRect(0, 0, w, h);

      if (fade > 0) {
        const glow = ctx.createRadialGradient(
          smoothX,
          smoothY,
          0,
          smoothX,
          smoothY,
          cell * HOVER_RADIUS_CELLS * 1.35
        );
        glow.addColorStop(0, `rgba(79,124,255,${0.14 * fade})`);
        glow.addColorStop(0.45, `rgba(131,111,255,${0.06 * fade})`);
        glow.addColorStop(1, "rgba(79,124,255,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        const centerCol = Math.floor(smoothX / cell);
        const centerRow = Math.floor(smoothY / cell);
        const R = HOVER_RADIUS_CELLS;
        const maxDist = R * cell * 1.15;

        for (let row = centerRow - R; row <= centerRow + R; row++) {
          for (let col = centerCol - R; col <= centerCol + R; col++) {
            const cx = col * cell;
            const cy = row * cell;
            if (cx < -cell || cy < -cell || cx > w + cell || cy > h + cell) continue;

            const px = cx + cell * 0.5;
            const py = cy + cell * 0.5;
            const dist = Math.hypot(px - smoothX, py - smoothY);
            if (dist > maxDist) continue;

            const t = 1 - dist / maxDist;
            const alpha = t * t * t * 0.42 * fade;
            const hash = (col * 7 + row * 13) % 11;
            const tint =
              hash === 0 ? "violet" : hash < 3 ? "blue" : "neutral";
            drawCell(cx, cy, alpha, tint);
          }
        }
      }

      const cssMoved =
        Math.abs(smoothX - lastCssX) > 1.5 || Math.abs(smoothY - lastCssY) > 1.5;
      if (stillAnimating && cssMoved) {
        docEl.style.setProperty("--mx", `${smoothX}px`);
        docEl.style.setProperty("--my", `${smoothY}px`);
        lastCssX = smoothX;
        lastCssY = smoothY;
      }

      if (stillAnimating) scheduleFrame();
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    docEl.addEventListener("mouseleave", onLeave);
    docEl.style.setProperty("--mx", `${smoothX}px`);
    docEl.style.setProperty("--my", `${smoothY}px`);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      docEl.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pixel-hover-canvas pointer-events-none fixed inset-0 z-[2]"
    />
  );
}
