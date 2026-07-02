"use client";

import { useEffect } from "react";
import { getGridCellSize } from "@/lib/pixel-config";

export default function EngineeringGrid() {
  useEffect(() => {
    const sync = () => {
      const cell = getGridCellSize(window.innerWidth);
      document.documentElement.style.setProperty("--grid-cell", `${cell}px`);
    };
    sync();
    window.addEventListener("resize", sync, { passive: true });
    return () => window.removeEventListener("resize", sync);
  }, []);

  return (
    <div aria-hidden className="engineering-grid-root">
      <div className="engineering-grid" />
      <div className="engineering-grid-fine" />
      <div className="engineering-grid-vignette" />
    </div>
  );
}
