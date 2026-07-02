"use client";

import type { CSSProperties, ReactNode } from "react";

export default function Marquee({
  children,
  speed = 30,
  reverse = false,
}: {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden">
      <div
        className="marquee-track flex w-max gap-12"
        style={
          {
            "--marquee-duration": `${speed}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as CSSProperties
        }
      >
        <div className="flex gap-12">{children}</div>
        <div className="flex gap-12" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
